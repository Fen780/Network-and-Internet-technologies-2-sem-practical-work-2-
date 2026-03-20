document.addEventListener("DOMContentLoaded", function () {
  const width = 600;
  const height = 600;
  const svg = d3.select("svg").attr("width", width).attr("height", height);

  const draw = (dataForm) => {
    const svg = d3.select("svg");
    let pict = drawCat(svg);
    pict.attr(
      "transform",
      `translate(${dataForm.cx.value}, ${dataForm.cy.value})
       rotate(${dataForm.angle.value})
       scale(${dataForm.sx.value}, ${dataForm.sy.value})`,
    );
  };

  const drawButton = document.getElementById("draw");
  drawButton.addEventListener("click", function () {
    draw(this.form);
  });

  let pict1 = drawCat(svg);
  pict1.attr("transform", `translate(400, 400) scale(1.5, 1.5) rotate(180)`);

  let pict2 = drawCat(svg);
  pict2.attr("transform", "translate(100, 500) rotate(90) scale(1.5, 1.5)");

  let pict3 = drawCat(svg);
  pict3.attr("transform", "translate(300, 300) rotate(0) scale(1, 1)");

  let pict4 = drawCat(svg);
  pict4.attr("transform", "translate(100, 100) rotate(180) scale(0.5, 0.5)");

  const clearButton = document.getElementById("clear");
  clearButton.addEventListener("click", function () {
    svg.selectAll("*").remove();
  });

  const animationOnBtn = document.getElementById("animationOnBtn");
  const animateButton = document.getElementById("animate");

  const coordsBlock = document.getElementById("coordsBlock");
  const speedBlock = document.getElementById("speedBlock");

  const reDrawForm = () => {
    const animationFields = document.querySelectorAll(".animationOn");

    if (animationOnBtn.checked) {
      coordsBlock.style.display = "none";
      speedBlock.style.display = "inline-block";

      drawButton.style.display = "none";
      clearButton.style.display = "none";
      animateButton.style.display = "inline";

      animationFields.forEach((e) => {
        e.style.display = "inline";
      });
    } else {
      coordsBlock.style.display = "block";
      speedBlock.style.display = "none";

      drawButton.style.display = "inline";
      clearButton.style.display = "inline";
      animateButton.style.display = "none";

      animationFields.forEach((e) => {
        e.style.display = "none";
      });
    }
  };

  animationOnBtn.addEventListener("change", reDrawForm);

  const runAnimation = (dataForm) => {
    const svg = d3.select("svg");
    let pict = drawCat(svg);

    const speed = Number(dataForm.animationSpeed.value);
    const duration = 6000 / speed;

    const angleFinish = Number(dataForm.angle.value);

    const sxStart = Number(dataForm.sx.value);
    const sxFinish = Number(dataForm.sx_finish.value);

    const syStart = Number(dataForm.sy.value);
    const syFinish = Number(dataForm.sy_finish.value);

    let path = drawPath();
    const pathNode = path.node();
    const pathLength = pathNode.getTotalLength();

    pict
      .attr(
        "transform",
        `translate(0, 0) rotate(0) scale(${sxStart}, ${syStart})`,
      )
      .transition()
      .ease(d3.easeLinear)
      .duration(duration)
      .attrTween("transform", function () {
        return function (t) {
          const point = pathNode.getPointAtLength(t * pathLength);

          const angle = angleFinish * t;
          const sx = sxStart + (sxFinish - sxStart) * t;
          const sy = syStart + (syFinish - syStart) * t;

          return `translate(${point.x}, ${point.y}) scale(${sx}, ${sy}) rotate(${angle})`;
        };
      });
  };

  animateButton.addEventListener("click", function () {
    runAnimation(this.form);
  });

  reDrawForm();
});
