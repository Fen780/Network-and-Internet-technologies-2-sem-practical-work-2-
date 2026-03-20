/* массив точек пути будет иметь следующий вид:
  [
    {x: координата, y: координата},
    {x: координата, y: координата},
    ...
  ]
*/

function createPathHeart() {
  const svg = d3.select("svg");
  const width = svg.attr("width");
  const height = svg.attr("height");
  let data = [];

  for (let t = 0; t <= Math.PI * 2; t += 0.1) {
    const tt = Math.PI + t; // поворот

    data.push({
      x:
        width / 2 +
        10 *
          (13 * Math.cos(tt) -
            5 * Math.cos(2 * tt) -
            2 * Math.cos(3 * tt) -
            Math.cos(4 * tt)),
      y: height / 2 + 10 * (-16 * Math.pow(Math.sin(tt), 3)),
    });
  }

  return data;
}

const drawPath = () => {
  const dataPoints = createPathHeart();

  const line = d3
    .line()
    .x((d) => d.x)
    .y((d) => d.y);
  const svg = d3.select("svg");
  const path = svg
    .append("path")
    .attr("d", line(dataPoints))
    .attr("stroke", "none")
    .attr("fill", "none");

  return path;
};

/*function translateAlong(
  path,
  sxStart,
  syStart,
  sxFinish,
  syFinish,
  angleFinish,
) {
  const pathNode = path.node();
  const pathLength = pathNode.getTotalLength();

  return function (t) {
    const point = pathNode.getPointAtLength(t * pathLength);

    const angle = angleFinish * t;
    const sx = sxStart + (sxFinish - sxStart) * t;
    const sy = syStart + (syFinish - syStart) * t;

    return `translate(${point.x}, ${point.y}) scale(${sx}, ${sy}) rotate(${angle})`;
  };
}*/
