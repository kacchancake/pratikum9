const state = {
  user: null,
  products: [
    { id: 1, name: "Laptop Gaming", price: 7500000 },
    { id: 2, name: "Mouse Wireless", price: 150000 },
    { id: 3, name: "Keyboard Mechanical", price: 350000 }
  ],
  cart: [],
  dummyUser: {
    email: "user@mail.com",
    password: "123456",
    name: "Budi"
  }
};

function updateHeader() {
  const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cart-count").innerText = totalQty;
  //tambahkan
let userLabel = document.getElementById("user-info");
let linklogin = document.getElementById("link_login");
let linklogout = document.getElementById("link_logout");

  if(state.user !=null ){
    userLabel.innerText = state.user.name;
    linklogin.style.display = "none";
    linklogout.style.display = "block";
    }else{
        userLabel.innerText = "";
        linklogin.style.display = "block";
        linklogout.style.display = "none";

    }
}
