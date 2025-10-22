// ==== Sunglasses Data ====
const sunglassesData = [
  { name: "Furi 02(G)", price: "€275.00", material: "Metal", color: "Silver/Clear", overlayId: "overlay1" },
  { name: "Fata 01", price: "€275.00", material: "Acetate", color: "Black", overlayId: "overlay2" },
  { name: "Kafka 01(BL)", price: "€285.00", material: "Acetate", color: "Black", overlayId: "overlay3" },
  { name: "Kant G13", price: "€285.00", material: "Nylon and Acetate", color: "Matte Grey", overlayId: "overlay4" },
  { name: "Hypnosis A02", price: "€310.00", material: "Nylon and Metal", color: "Silver/Clear", overlayId: "overlay5" },
  { name: "Fuse MGR1", price: "€290.00", material: "Nylon and Metal", color: "Red/Green", overlayId: "overlay6" },
  { name: "Siguer MSV1", price: "Sold Out", material: "Nylon", color: "Violet", overlayId: "overlay7" },
  { name: "Milky Way 02BL", price: "Sold Out", material: "Mixed Metals", color: "Blue/Silver", overlayId: "overlay8" },
  { name: "Fuse MSV1", price: "€290.00", material: "Nylon and Metal", color: "Silver/Clear", overlayId: "overlay9" },
  { name: "Orbit 01", price: "€265.00", material: "Acetate", color: "Dark Blue", overlayId: "overlay10" },
  { name: "MM201 MGR1", price: "€695.00", material: "Acetate and Titanium", color: "Khaki Green", overlayId: "overlay11" },
  { name: "MM203 Leather", price: "Sold Out", material: "Leather and Titanium", color: "Red", overlayId: "overlay12" }
];

// ==== DOM ELEMENTS ====
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productMaterial = document.getElementById("productMaterial");
const productColor = document.getElementById("productColor");
const overlays = document.querySelectorAll(".overlay");
const slideshowImages = document.querySelectorAll(".slides img");

// ==== Update Product Info ====
function updateProductInfo(index) {
  const product = sunglassesData[index];

  // Update product text
  productName.textContent = product.name;
  productPrice.textContent = product.price;
  productMaterial.textContent = product.material;
  productColor.textContent = product.color;

  // Hide all overlays first
  overlays.forEach(img => img.style.display = "none");

  // Show selected overlay
  const activeOverlay = document.getElementById(product.overlayId);
  activeOverlay.style.display = "block";
  activeOverlay.style.opacity = "0";

  // Add smooth fade-in effect
  setTimeout(() => {
    activeOverlay.style.transition = "opacity 0.4s ease-in-out";
    activeOverlay.style.opacity = "1";
  }, 50);
}

// ==== Event Listeners for Sunglass Thumbnails ====
slideshowImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    updateProductInfo(index);

    // Highlight active pair
    slideshowImages.forEach(i => i.classList.remove("active"));
    img.classList.add("active");
  });
});

// ==== Default State on Page Load ====
updateProductInfo(3); // Shows Kant G13 initially
