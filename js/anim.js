// Animación simple de movimiento
document.addEventListener("DOMContentLoaded", () => {
  const flowers = document.querySelectorAll(".flower");
  flowers.forEach((flower, i) => {
    flower.animate(
      [
        { transform: "translateY(0px)" },
        { transform: "translateY(-10px)" },
        { transform: "translateY(0px)" }
      ],
      {
        duration: 4000 + i * 500,
        iterations: Infinity
      }
    );
  });
});
