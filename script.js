var products = [
  { name: "Mobile", price: 15000, rating: 4.2, category: "Electronics" , image: "mobile.jpg"},
  { name: "Laptop", price: 55000, rating: 4.5, category: "Electronics" , image: "laptop.jpg"},
  { name: "Headphones", price: 2000, rating: 4.0, category: "Electronics" , image: "headphones.jpg"},
  { name: "Smart Watch", price: 4000, rating: 4.1, category: "Electronics" , image: "smartwatch.jpg"},
  { name: "Camera", price: 30000, rating: 4.3, category: "Electronics" , image: "camera.jpg"},

  { name: "T-Shirt", price: 800, rating: 4.0, category: "Clothing" , image: "tshirt.jpg"},
  { name: "Jeans", price: 1500, rating: 4.2, category: "Clothing" , image: "jeans.jpg"},
  { name: "Jacket", price: 3000, rating: 4.4, category: "Clothing" , image: "jacket.jpg"},
  { name: "Shoes", price: 2500, rating: 4.1, category: "Clothing" , image: "shoes.jpg"},
  { name: "Cap", price: 400, rating: 3.9, category: "Clothing" , image: "cap.jpg"},

  { name: "Chair", price: 2000, rating: 4.0, category: "Furniture" , image: "chair.jpg"},
  { name: "Table", price: 3500, rating: 4.3, category: "Furniture" , image: "table.jpg"},
  { name: "Sofa", price: 15000, rating: 4.5, category: "Furniture" , image: "sofa.jpg"},
  { name: "Bed", price: 20000, rating: 4.4, category: "Furniture" , image: "bed.jpg"},
  { name: "Shelf", price: 1800, rating: 4.1, category: "Furniture" , image: "shelf.jpg"},

  { name: "Book", price: 300, rating: 4.6, category: "Books" , image: "book.jpg"},
  { name: "Notebook", price: 100, rating: 4.2, category: "Books" , image: "notebook.jpg"},
  { name: "Pen", price: 20, rating: 4.0, category: "Books" , image: "pen.jpg"},
  { name: "Bag", price: 1200, rating: 4.3, category: "Books" , image: "bag.jpg"},
  { name: "Calculator", price: 900, rating: 4.4, category: "Books" , image: "calculator.jpg"}
];

function showProducts(list) {
  var box = document.getElementById("productList");
  box.innerHTML = "";

  for (var i = 0; i < list.length; i++) {
    box.innerHTML = box.innerHTML +
  "<div class='item'>" +
  "<img src='" + list[i].image + "' class='productImg'>" +
  "<p><b>" + list[i].name + "</b></p>" +
  "<p>Price: ₹" + list[i].price + "</p>" +
  "<p>Rating: " + list[i].rating + "</p>" +
  "<p>Category: " + list[i].category + "</p>" +
  "</div>";
  }
}

function updateProducts() {
  var category = document.getElementById("category").value;
  var sortType = document.getElementById("sort").value;

  var temp = [];

  for (var i = 0; i < products.length; i++) {
    if (category == "all" || products[i].category == category) {
      temp.push(products[i]);
    }
  }
  for (var i = 0; i < temp.length; i++) {
    for (var j = i + 1; j < temp.length; j++) {

      if (sortType == "priceAsc" && temp[i].price > temp[j].price ||
          sortType == "priceDesc" && temp[i].price < temp[j].price ||
          sortType == "nameAsc" && temp[i].name > temp[j].name ||
          sortType == "nameDesc" && temp[i].name < temp[j].name ||
          sortType == "ratingAsc" && temp[i].rating > temp[j].rating ||
          sortType == "ratingDesc" && temp[i].rating < temp[j].rating) {

        var swap = temp[i];
        temp[i] = temp[j];
        temp[j] = swap;
      }
    }
  }

  showProducts(temp);
}

showProducts(products);
