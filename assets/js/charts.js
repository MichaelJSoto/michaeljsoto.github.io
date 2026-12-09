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

    // Fills the box for point i: the position first, then each series' value and name.
    function fill(i) {
      tip.textContent = "";
      var head = document.createElement("p");
      head.className = "chart-tip-head";
      head.textContent = data.label[i];
      tip.appendChild(head);
      data.series.forEach(function (series) {
        var row = document.createElement("p");
        var key = document.createElement("span");
        var value = document.createElement("strong");
        var name = document.createElement("span");
        row.className = "chart-tip-row";
        key.className = "chart-tip-key";
        key.style.background = series.color;
        value.textContent = series.values[i];
        name.textContent = " " + series.name;
        row.appendChild(key);
        row.appendChild(value);
        row.appendChild(name);
        tip.appendChild(row);
      });
    }

    // Shows point i: the line and dots at its position and the box beside it, on whichever side
    // has room.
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
      if (x > 55) {
        tip.style.left = "auto";
        tip.style.right = (100 - x) + "%";
      } else {
        tip.style.right = "auto";
        tip.style.left = x + "%";
      }
      tip.classList.toggle("chart-tip-left", x > 55);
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
