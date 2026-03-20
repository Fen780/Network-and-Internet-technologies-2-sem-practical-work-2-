function drawCat(svg) {
  let cat = svg.append("g").style("stroke", "#333").style("stroke-width", 2);

  // левое ухо
  cat
    .append("polygon")
    .attr("points", "-35,-30 -15,-75 5,-30")
    .style("fill", "gray");

  // правое ухо
  cat
    .append("polygon")
    .attr("points", "-5,-30 15,-75 35,-30")
    .style("fill", "gray");

  // голова
  cat
    .append("circle")
    .attr("cx", 0)
    .attr("cy", 0)
    .attr("r", 50)
    .style("fill", "gray");

  // левый глаз
  cat
    .append("circle")
    .attr("cx", -15)
    .attr("cy", -5)
    .attr("r", 4)
    .style("fill", "black")
    .style("stroke", "black");

  // правый глаз
  cat
    .append("circle")
    .attr("cx", 15)
    .attr("cy", -5)
    .attr("r", 4)
    .style("fill", "black")
    .style("stroke", "black");

  // нос
  cat
    .append("polygon")
    .attr("points", "0,10 -6,18 6,18")
    .style("fill", "pink")
    .style("stroke", "gray");

  // левые усы
  cat
    .append("line")
    .attr("x1", -5)
    .attr("y1", 15)
    .attr("x2", -40)
    .attr("y2", 10);

  cat
    .append("line")
    .attr("x1", -5)
    .attr("y1", 20)
    .attr("x2", -40)
    .attr("y2", 20);

  // правые усы
  cat.append("line").attr("x1", 5).attr("y1", 15).attr("x2", 40).attr("y2", 10);
  cat.append("line").attr("x1", 5).attr("y1", 20).attr("x2", 40).attr("y2", 20);

  return cat;
}
