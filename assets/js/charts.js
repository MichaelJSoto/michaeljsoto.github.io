/*
 * The hover and keyboard readout for the charts on the enhancement pages.
 * Programmer: Michael Soto | Date: December 9, 2026
 * Intent: point at a chart, or tab to it and press the arrow keys, to read the exact values at
 *   that point: a thin line marks the position, a dot sits on each line, and a small box lists
 *   every series there.
 * Decision: the readout only adds convenience; every value it shows is also in the table under
 *   the chart, and the chart reads fine with this script turned off. Each chart carries its own
 *   numbers in a data-chart attribute, written by render_charts.py, and all text goes in with
 *   textContent, never as HTML. A screen reader hears the same readout through a polite live
 *   region when the keys move it.
 */
(function () {
  "use strict";

  var SVG = "http://www.w3.org/2000/svg";

  // Builds the readout for one chart panel.
  function setUp(panel) {
    var data = JSON.parse(panel.getAttribute("data-chart"));
    var plot = panel.querySelector(".chart-plot");
    var live = panel.parentNode.querySelector(".chart-readout");
    var line = document.createElement("div");
    var tip = document.createElement("div");
    var dots = data.series.map(function (series) {
      var dot = document.createElement("div");
      dot.className = "chart-dot";
      dot.style.background = series.color;
      dot.hidden = true;
      return dot;
    });
    var index = -1;

    line.className = "chart-crosshair";
    tip.className = "chart-tip";
    line.hidden = true;
    tip.hidden = true;
    plot.appendChild(line);
    dots.forEach(function (dot) {
      plot.appendChild(dot);
    });
    plot.appendChild(tip);

    // Fills the box for point i: the position first, then each series' marker and value. The
    // legend (or, for one series, the chart's title) names each marker, so the box stays narrow
    // enough to sit beside the line in a small panel; the spoken readout says the names.
    function fill(i) {
      tip.textContent = "";
      var head = document.createElement("p");
      head.className = "chart-tip-head";
      head.textContent = data.label[i];
      tip.appendChild(head);
      data.series.forEach(function (series) {
        var row = document.createElement("p");
        var key = document.createElementNS(SVG, "svg");
        var mark = document.createElementNS(SVG, "path");
        var value = document.createElement("strong");
        row.className = "chart-tip-row";
        key.setAttribute("class", "chart-tip-key");
        key.setAttribute("viewBox", "-6 -6 12 12");
        key.setAttribute("aria-hidden", "true");
        mark.setAttribute("d", series.mark);
        mark.setAttribute("fill", series.color);
        key.appendChild(mark);
        value.textContent = series.values[i];
        row.appendChild(key);
        row.appendChild(value);
        tip.appendChild(row);
      });
    }

    // How many data points a box would hide, given in plot pixels. The dots at the point being
    // read count ten times over, so the box never sits on what it describes.
    function covered(left, top, width, height, i) {
      var plotWidth = plot.clientWidth;
      var pad = 6; // a marker's radius and its ring
      var count = 0;
      data.series.forEach(function (series) {
        series.y.forEach(function (y, j) {
          var px = data.x[j] / 100 * plotWidth;
          if (px > left - pad && px < left + width + pad && y > top - pad && y < top + height + pad) {
            count += j === i ? 10 : 1;
          }
        });
      });
      return count;
    }

    // Places the box for point i inside the plot, never over the axis labels: beside the line on
    // either side, at the top, the bottom or the middle, wherever it hides the fewest points.
    // Ties go to the side with more room, then to the top, then the bottom.
    function place(i) {
      var plotWidth = plot.clientWidth;
      var plotHeight = plot.clientHeight;
      var width = tip.offsetWidth;
      var height = tip.offsetHeight;
      var px = data.x[i] / 100 * plotWidth;
      var gap = 10;
      var sides = data.x[i] > 55 ? [px - gap - width, px + gap] : [px + gap, px - gap - width];
      var best = null;
      sides.forEach(function (side) {
        var left = Math.max(0, Math.min(plotWidth - width, side));
        var low = Math.max(0, plotHeight - height);
        [0, low, Math.round(low / 2)].forEach(function (top) {
          var cost = covered(left, top, width, height, i);
          if (best === null || cost < best.cost) {
            best = { left: left, top: top, cost: cost };
          }
        });
      });
      tip.style.left = best.left + "px";
      tip.style.top = best.top + "px";
    }

    // Shows point i: the line and dots at its position and the box where it hides the least.
    function show(i, announce) {
      index = i;
      var x = data.x[i];
      fill(i);
      line.style.left = x + "%";
      line.hidden = false;
      dots.forEach(function (dot, s) {
        dot.style.left = x + "%";
        dot.style.top = data.series[s].y[i] + "px";
        dot.hidden = false;
      });
      tip.hidden = false;
      place(i);
      if (announce && live) {
        live.textContent = data.label[i] + ": " + data.series.map(function (s) {
          return s.name + " " + s.values[i];
        }).join(", ");
      }
    }

    // Hides the line, the dots and the box.
    function hide() {
      line.hidden = true;
      tip.hidden = true;
      dots.forEach(function (dot) {
        dot.hidden = true;
      });
    }

    // The point nearest a horizontal percentage of the plot.
    function nearest(percent) {
      var best = 0;
      for (var i = 1; i < data.x.length; i++) {
        if (Math.abs(data.x[i] - percent) < Math.abs(data.x[best] - percent)) {
          best = i;
        }
      }
      return best;
    }

    plot.addEventListener("pointermove", function (event) {
      var box = plot.getBoundingClientRect();
      show(nearest((event.clientX - box.left) / box.width * 100), false);
    });
    plot.addEventListener("pointerleave", function () {
      if (document.activeElement !== panel) {
        hide();
      }
    });

    // Keyboard: arrows step one point, Home and End jump to the ends, Escape closes the readout.
    panel.addEventListener("keydown", function (event) {
      var last = data.x.length - 1;
      // Before any point is shown, the keys start from the last point, as focusing the chart does.
      var at = index < 0 ? last : index;
      var next = {
        ArrowRight: Math.min(last, at + 1),
        ArrowLeft: Math.max(0, at - 1),
        Home: 0,
        End: last
      }[event.key];
      if (event.key === "Escape") {
        hide();
        return;
      }
      if (next === undefined) {
        return;
      }
      event.preventDefault();
      show(next, true);
    });
    panel.addEventListener("focus", function () {
      show(index < 0 ? data.x.length - 1 : index, true);
    });
    panel.addEventListener("blur", hide);
  }

  document.querySelectorAll(".chart-panel[data-chart]").forEach(setUp);
}());
