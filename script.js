async function seedDatabase() {
  try {
    for (const product of productsList) {
      await db.collection("products")
        .doc(product.id)
        .set({
          name: product.name,
          category: product.category,
          unit: product.unit,
          price: product.price,
          tag: product.tag,
          emoji: product.emoji,
          lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        });
    }

    alert("✅ All products uploaded successfully!");
  } catch (error) {
    console.error(error);
    alert("❌ Upload failed");
  }
}