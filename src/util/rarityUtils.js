// utils/rarityUtils.js
const getRarityColor = (rarity) => {
  switch (rarity?.toUpperCase()) {
    case "COMMON":
      return "#6c757d";
    case "UNCOMMON":
      return "#198754";
    case "RARE":
      return "#0d6efd";
    case "EPIC":
      return "#0dcaf0";
    case "LEGENDARY":
      return "#ffc107";
    default:
      return "#6c757d";
  }
};

export default getRarityColor;
