import { CiCoffeeCup, CiIceCream, CiPizza, CiGrid41 } from "react-icons/ci";
import { FaFish, FaHamburger } from "react-icons/fa";

import imageSlider1 from "../assets/slider1.jpg";
import imageSlider2 from "../assets/slider2.jpg";
import imageSlider3 from "../assets/slider3.jpg";
import imageSlider4 from "../assets/slider4.jpg";

import categoryImage1 from "../assets/Baked.png";
import categoryImage2 from "../assets/Burger.png";
import categoryImage3 from "../assets/Chicken.png";
import categoryImage4 from "../assets/Coffee.png";
import juiceImage from "../assets/Juice.jpg";
import riceImage from "../assets/RIce.jpg";
import parottaImage from "../assets/Parotta.jpg";
import biriyaniImage from "../assets/Biriyani.jpg";
import noodlesImage from "../assets/Noodles.jpg";
import curryImage from "../assets/Curry.jpg";
import iceCreamImage from "../assets/Ice Cream.jpg";
import dessertImage from "../assets/Dessert.jpg";
import categoryImage5 from "../assets/Fast.png";
import categoryImage6 from "../assets/Fish.png";

import teamImage1 from "../assets/manager.jpg";
import teamImage2 from "../assets/chef-1.jpg";
import teamImage3 from "../assets/chef2.jpg";

import blogImage1 from "../assets/blog1.jpg";
import blogImage2 from "../assets/blog2.jpg";
import blogImage3 from "../assets/blog3.jpg";
import blogImage4 from "../assets/blog-4.jpg";
import blogImage5 from "../assets/blog5.jpg";
import blogImage6 from "../assets/blog6.jpg";
import blogImage7 from "../assets/blog7.jpg";
import blogImage8 from "../assets/blog8.jpg";
import blogImage9 from "../assets/blog9.jpg";
import blogImage10 from "../assets/blog10.jpg";

import clientImage1 from "../assets/person1.jpg";
import clientImage2 from "../assets/person2.jpg";
import clientImage3 from "../assets/person3.jpg";
import clientImage4 from "../assets/person4.jpg";

// import burger from "../assets/product/dish_06.png";
// import pizza from "../assets/product/our-story.png";
// import drink from "../assets/product/d1.png";
// import iceCream from "../assets/product/i1.png";
// import fish from "../assets/product/fi2.png";

export const headerLinks = [
  {
    id: 1,
    title: "Home",
    to: "/",
  },

  {
    id: 2,
    title: "Menu",
    to: "/menu",
  },

  {
    id: 3,
    title: "About US",
    to: "/about",
  },

  {
    id: 4,
    title: "Blog",
    to: "/blog",
  },
];

export const todaysSpecialData = [
  {
    id: 1,
    title: "Royal Cheese Burger",
    price: 25,
    image: classicBeefBurgerImg, // Reusing existing image
    description: "Juicy beef with melted cheese and fresh vegetables.",
  },
  {
    id: 2,
    title: "Spicy Chicken Pizza",
    price: 30,
    image: bbqChickenPizzaImg, // Reusing existing image
    description: "Hot and spicy chicken with crispy crust.",
  },
  {
    id: 3,
    title: "Chocolate Delight",
    price: 15,
    image: chocolateCakeImg, // Reusing existing image
    description: "Rich chocolate cake with sweet cream.",
  },
];

export const loginFormData = [
  {
    id: 1,
    title: "Email",
    name: "email",
    type: "text",
  },
  {
    id: 2,
    title: "Password",
    name: "password",
    type: "password",
  },
];

export const sliderImages = [
  imageSlider1,
  imageSlider2,
  imageSlider3,
  imageSlider4,
];

export const categoryDta = [
  {
    id: 1,
    img: categoryImage1,
  },

  {
    id: 2,
    img: categoryImage2,
  },

  {
    id: 3,
    img: categoryImage3,
  },

  {
    id: 4,
    img: juiceImage,
  },

  {
    id: 5,
    img: categoryImage5,
  },

  {
    id: 6,
    img: categoryImage6,
  },
];

import burger from "../assets/Burger.png";
import pizza from "../assets/pizzaPanner.png";
import drink from "../assets/Coffee.png";
import iceCream from "../assets/Baked.png";
import fish from "../assets/Fish.png";
import chicken from "../assets/Chicken.png";

// Specific Burger Assets
import bbqBurgerImg from "../assets/Burger/BBQ Burger.jpg";
import baconBurgerImg from "../assets/Burger/Bacon Burger.jpg";
import cheeseburgerImg from "../assets/Burger/Cheeseburger.jpg";
import chickenBurgerImg from "../assets/Burger/Chicken Burger.jpg";
import classicBeefBurgerImg from "../assets/Burger/Classic Beef Burger.jpg";
import doublePattyBurgerImg from "../assets/Burger/Double Patty Burger.jpg";
import fishFilletBurgerImg from "../assets/Burger/Fish Fillet Burger.jpg";
import lambBurgerImg from "../assets/Burger/Lamb Burger.jpg";
import mushroomSwissBurgerImg from "../assets/Burger/Mushroom Swiss Burger.jpg";
import paneerBurgerImg from "../assets/Burger/Paneer Burger.jpg";
import slidersBurgerImg from "../assets/Burger/Sliders (Mini Burgers).jpg";
import spicyBurgerImg from "../assets/Burger/Spicy Burger.jpg";
import turkeyBurgerImg from "../assets/Burger/Turkey Burger.jpg";
import vegBurgerImg from "../assets/Burger/Veg Burger.jpg";
import veganBurgerImg from "../assets/Burger/Vegan Burger.jpg";

// Specific Pizza Assets
import bbqChickenPizzaImg from "../assets/Pizza/BBQ Chicken Pizza.jpg";
import buffaloChickenPizzaImg from "../assets/Pizza/Buffalo Chicken Pizza.jpg";
import fourCheesePizzaImg from "../assets/Pizza/Four Cheese Pizza.jpg";
import hawaiianPizzaImg from "../assets/Pizza/Hawaiian Pizza.jpg";
import margheritaPizzaImg from "../assets/Pizza/Margherita Pizza.jpg";
import meatLoversPizzaImg from "../assets/Pizza/Meat Lovers Pizza.jpg";
import mexicanPizzaImg from "../assets/Pizza/Mexican Pizza.jpg";
import mushroomPizzaImg from "../assets/Pizza/Mushroom Pizza.jpg";
import neapolitanPizzaImg from "../assets/Pizza/Neapolitan Pizza.jpg";
import paneerPizzaImg from "../assets/Pizza/Paneer Pizza.jpg";
import pepperoniPizzaImg from "../assets/Pizza/Pepperoni Pizza.jpg";
import seafoodPizzaImg from "../assets/Pizza/Seafood Pizza.jpg";
import sicilianPizzaImg from "../assets/Pizza/Sicilian Pizza.jpg";
import veganPizzaImg from "../assets/Pizza/Vegan Pizza.jpg";
import veggiePizzaImg from "../assets/Pizza/Veggie Pizza.jpg";

// Specific Chicken Assets
import bbqChickenImg from "../assets/Chicken/BBQ Chicken.jpg";
import chickenBurgerCollectionImg from "../assets/Chicken/Chicken Burger.jpg";
import chickenCurrySampleImg from "../assets/Chicken/Chicken Curry.jpg";
import chickenLollipopImg from "../assets/Chicken/Chicken Lollipop.jpg";
import chickenNuggetsImg from "../assets/Chicken/Chicken Nuggets.jpg";
import chickenPopcornImg from "../assets/Chicken/Chicken Popcorn.jpg";
import chickenSandwichImg from "../assets/Chicken/Chicken Sandwich.jpg";
import chickenShawarmaImg from "../assets/Chicken/Chicken Shawarma.jpg";
import chickenTikkaImg from "../assets/Chicken/Chicken Tikka.jpg";
import chickenWingsImg from "../assets/Chicken/Chicken Wings.jpg";
import crispyChickenStripsImg from "../assets/Chicken/Crispy Chicken Strips.jpg";
import friedChickenImg from "../assets/Chicken/Fried Chicken.jpg";
import grilledChickenImg from "../assets/Chicken/Grilled Chicken.jpg";
import periPeriChickenImg from "../assets/Chicken/Peri Peri Chicken.jpg";
import tandooriChickenImg from "../assets/Chicken/Tandoori Chicken.jpg";

// Specific Fish Assets
import fish65Img from "../assets/Fish/Fish 65.jpg";
import fishCurryImg from "../assets/Fish/Fish Curry.jpg";
import fishCutletImg from "../assets/Fish/Fish Cutlet.jpg";
import fishFingerImg from "../assets/Fish/Fish Finger.jpg";
import fishFryImg from "../assets/Fish/Fish Fry.jpg";
import fishKebabImg from "../assets/Fish/Fish Kebab.jpg";
import fishMasalaImg from "../assets/Fish/Fish Masala.jpg";
import fishMoileeImg from "../assets/Fish/Fish Moilee.jpg";
import fishPakoraImg from "../assets/Fish/Fish Pakora.jpg";
import fishPulusuImg from "../assets/Fish/Fish Pulusu.jpg";
import fishRoastImg from "../assets/Fish/Fish Roast.jpg";
import fishTikkaImg from "../assets/Fish/Fish Tikka.jpg";
import grilledFishImg from "../assets/Fish/Grilled Fish.jpg";
import lemonFishImg from "../assets/Fish/Lemon Fish.jpg";
import pepperFishImg from "../assets/Fish/Pepper Fish.jpg";

// Specific Biriyani Assets
import amburBiriyaniImg from "../assets/Biriyani/Ambur Biriyani.jpg";
import beefBiriyaniImg from "../assets/Biriyani/Beef Biriyani.jpg";
import chickenBiriyaniImg from "../assets/Biriyani/Chicken Biriyani.jpg";
import dindigulBiriyaniImg from "../assets/Biriyani/Dindigul Biriyani.jpg";
import eggBiriyaniImg from "../assets/Biriyani/Egg Biriyani.jpg";
import fishBiriyaniImg from "../assets/Biriyani/Fish Biriyani.jpg";
import hyderabadiBiriyaniImg from "../assets/Biriyani/Hyderabadi Biriyani.jpg";
import kolkataBiriyaniImg from "../assets/Biriyani/Kolkata Biriyani.jpg";
import lucknowiBiriyaniImg from "../assets/Biriyani/Lucknowi Biriyani.jpg";
import mushroomBiriyaniImg from "../assets/Biriyani/Mushroom Biriyani.jpg";
import muttonBiriyaniImg from "../assets/Biriyani/Mutton Biriyani.jpg";
import paneerBiriyaniImg from "../assets/Biriyani/Paneer Biriyani.jpg";
import prawnBiriyaniImg from "../assets/Biriyani/Prawn Biriyani.jpg";
import thalasseryBiriyaniImg from "../assets/Biriyani/Thalassery Biriyani.jpg";
import vegBiriyaniImg from "../assets/Biriyani/Veg Biriyani.jpg";

// Specific Juice Assets
import appleJuiceImg from "../assets/Juice/Apple Juice.jpg";
import avocadoJuiceImg from "../assets/Juice/Avocado Juice.jpg";
import beetrootJuiceImg from "../assets/Juice/Beetroot Juice.jpg";
import carrotJuiceImg from "../assets/Juice/Carrot Juice.jpg";
import grapeJuiceImg from "../assets/Juice/Grape Juice.jpg";
import kiwiJuiceImg from "../assets/Juice/Kiwi Juice.jpg";
import lemonJuiceImg from "../assets/Juice/Lemon Juice.jpg";
import mangoJuiceImg from "../assets/Juice/Mango Juice.jpg";
import mixedFruitJuiceImg from "../assets/Juice/Mixed Fruit Juice.jpg";
import orangeJuiceImg from "../assets/Juice/Orange Juice.jpg";
import pineappleJuiceImg from "../assets/Juice/Pineapple Juice.jpg";
import pomegranateJuiceImg from "../assets/Juice/Pomegranate Juice.jpg";
import strawberryJuiceImg from "../assets/Juice/Strawberry Juice.jpg";
import sugarcaneJuiceImg from "../assets/Juice/Sugarcane Juice.jpg";
import watermelonJuiceImg from "../assets/Juice/Watermelon Juice.jpg";

// Specific Ice Cream Assets
import blackCurrantImg from "../assets/Ice Cream/Black Currant.jpg";
import butterscotchImg from "../assets/Ice Cream/Butterscotch.jpg";
import chocolateImg from "../assets/Ice Cream/Chocolate.jpg";
import chocolateChipImg from "../assets/Ice Cream/Chocolate Chip.jpg";
import coneIceCreamImg from "../assets/Ice Cream/Cone Ice Cream.jpg";
import cookiesAndCreamImg from "../assets/Ice Cream/Cookies & Cream.jpg";
import gelatoImg from "../assets/Ice Cream/Gelato.jpg";
import iceCreamSandwichImg from "../assets/Ice Cream/Ice Cream Sandwich.jpg";
import kulfiImg from "../assets/Ice Cream/Kulfi.jpg";
import mangoImg from "../assets/Ice Cream/Mango.jpg";
import pistachioImg from "../assets/Ice Cream/Pistachio.jpg";
import strawberryImg from "../assets/Ice Cream/Strawberry.jpg";
import sundaeImg from "../assets/Ice Cream/Sundae.jpg";
import tenderCoconutImg from "../assets/Ice Cream/Tender Coconut.jpg";
import vanillaImg from "../assets/Ice Cream/Vanilla.jpg";

// Specific Dessert Assets
import brownieImg from "../assets/Dessert/Brownie.jpg";
import cheesecakeImg from "../assets/Dessert/Cheesecake.jpg";
import chocolateCakeImg from "../assets/Dessert/Chocolate Cake.jpg";
import cupCakeImg from "../assets/Dessert/Cup Cake.jpg";
import donutImg from "../assets/Dessert/Donut.jpg";
import fruitSaladImg from "../assets/Dessert/Fruit Salad.jpg";
import gulabJamunImg from "../assets/Dessert/Gulab Jamun.jpg";
import halwaImg from "../assets/Dessert/Halwa.jpg";
import iceCreamSundaeImg from "../assets/Dessert/Ice Cream Sundae.jpg";
import macaronImg from "../assets/Dessert/Macaron.jpg";
import pastryImg from "../assets/Dessert/Pastry.jpg";
import payasamImg from "../assets/Dessert/Payasam.jpg";
import rasgullaImg from "../assets/Dessert/Rasgulla.jpg";
import tiramisuImg from "../assets/Dessert/Tiramisu.jpg";

// Specific Noodles Assets
import butterNoodlesImg from "../assets/Noodles/Butter Noodles.jpg";
import chickenNoodlesImg from "../assets/Noodles/Chicken Noodles.jpg";
import chowMeinImg from "../assets/Noodles/Chow Mein.jpg";
import eggNoodlesImg from "../assets/Noodles/Egg Noodles.jpg";
import garlicNoodlesImg from "../assets/Noodles/Garlic Noodles.jpg";
import hakkaNoodlesImg from "../assets/Noodles/Hakka Noodles.jpg";
import panFriedNoodlesImg from "../assets/Noodles/Pan Fried Noodles.jpg";
import ramenImg from "../assets/Noodles/Ramen.jpg";
import schezwanNoodlesImg from "../assets/Noodles/Schezwan Noodles.jpg";
import seafoodNoodlesImg from "../assets/Noodles/Seafood Noodles.jpg";
import singaporeNoodlesImg from "../assets/Noodles/Singapore Noodles.jpg";
import sobaNoodlesImg from "../assets/Noodles/Soba Noodles.jpg";
import spicyNoodlesImg from "../assets/Noodles/Spicy Noodles.jpg";
import udonNoodlesImg from "../assets/Noodles/Udon Noodles.jpg";
import vegNoodlesImg from "../assets/Noodles/Veg Noodles.jpg";

// Specific Curry Assets
import butterChickenImg from "../assets/Curry/Butter Chicken.jpg";
import chettinadChickenImg from "../assets/Curry/Chettinad Chicken.jpg";
import chickenCurryImg from "../assets/Curry/Chicken Curry.jpg";
import coconutCurryImg from "../assets/Curry/Coconut Curry.jpg";
import dalCurryImg from "../assets/Curry/Dal Curry.jpg";
import eggCurryImg from "../assets/Curry/Egg Curry.jpg";
import fishCurryFromCurryImg from "../assets/Curry/Fish Curry.jpg";
import kadaiChickenImg from "../assets/Curry/Kadai Chicken.jpg";
import kurmaImg from "../assets/Curry/Kurma.jpg";
import muttonCurryImg from "../assets/Curry/Mutton Curry.jpg";
import paneerButterMasalaImg from "../assets/Curry/Paneer Butter Masala.jpg";
import pepperChickenImg from "../assets/Curry/Pepper Chicken.jpg";
import rasamImg from "../assets/Curry/Rasam.jpg";
import sambarImg from "../assets/Curry/Sambar.jpg";
import vegetableCurryImg from "../assets/Curry/Vegetable Curry.jpg";

// Specific Rice Assets
import chickenFriedRiceImg from "../assets/Rice/Chicken Fried Rice.jpg";
import coconutRiceImg from "../assets/Rice/Coconut Rice.jpg";
import curdRiceImg from "../assets/Rice/Curd Rice.jpg";
import eggFriedRiceImg from "../assets/Rice/Egg Fried Rice.jpg";
import friedRiceImg from "../assets/Rice/Fried Rice.jpg";
import gheeRiceImg from "../assets/Rice/Ghee Rice.jpg";
import jeeraRiceImg from "../assets/Rice/Jeera Rice.jpg";
import khichdiImg from "../assets/Rice/Khichdi.jpg";
import lemonRiceImg from "../assets/Rice/Lemon Rice.jpg";
import plainRiceImg from "../assets/Rice/Plain Rice.jpg";
import pulaoImg from "../assets/Rice/Pulao.jpg";
import rasamRiceImg from "../assets/Rice/Rasam Rice.jpg";
import sambarRiceImg from "../assets/Rice/Sambar Rice.jpg";
import tomatoRiceImg from "../assets/Rice/Tomato Rice.jpg";
import vegFriedRiceImg from "../assets/Rice/Veg Fried Rice.jpg";

// Specific Parotta Assets
import beefParottaImg from "../assets/Parotta/Beef Parotta.jpg";
import bunParottaImg from "../assets/Parotta/Bun Parotta.jpg";
import cheeseParottaImg from "../assets/Parotta/Cheese Parotta.jpg";
import chickenParottaImg from "../assets/Parotta/Chicken Parotta.jpg";
import chilliParottaImg from "../assets/Parotta/Chilli Parotta.jpg";
import coinParottaImg from "../assets/Parotta/Coin Parotta.jpg";
import eggParottaImg from "../assets/Parotta/Egg Parotta.jpg";
import kothuParottaImg from "../assets/Parotta/Kothu Parotta.jpg";
import malabarParottaImg from "../assets/Parotta/Malabar Parotta.jpg";
import noolParottaImg from "../assets/Parotta/Nool Parotta.jpg";
import paneerParottaImg from "../assets/Parotta/paneer parotta.jpg";
import plainParottaImg from "../assets/Parotta/Plain Parotta.jpg";
import stuffedParottaImg from "../assets/Parotta/Stuffed Parotta.jpg";
import vegKothuParottaImg from "../assets/Parotta/Veg Kothu Parotta.jpg";
import wheatParottaImg from "../assets/Parotta/Wheat Parotta.jpg";

export const productData = [
  // === BURGERS (1-15) ===
  { id: 1, title: "Classic Beef Burger", image: classicBeefBurgerImg, category: "burger", qty: 1, price: 14 },
  { id: 2, title: "Cheeseburger", image: cheeseburgerImg, category: "burger", qty: 1, price: 15 },
  { id: 3, title: "Chicken Burger", image: chickenBurgerImg, category: "burger", qty: 1, price: 16 },
  { id: 4, title: "Veg Burger", image: vegBurgerImg, category: "burger", qty: 1, price: 13 },
  { id: 5, title: "Double Patty Burger", image: doublePattyBurgerImg, category: "burger", qty: 1, price: 19 },
  { id: 6, title: "Bacon Burger", image: baconBurgerImg, category: "burger", qty: 1, price: 17 },
  { id: 7, title: "Fish Fillet Burger", image: fishFilletBurgerImg, category: "burger", qty: 1, price: 16 },
  { id: 8, title: "Spicy Burger", image: spicyBurgerImg, category: "burger", qty: 1, price: 15 },
  { id: 9, title: "BBQ Burger", image: bbqBurgerImg, category: "burger", qty: 1, price: 16 },
  { id: 10, title: "Mushroom Swiss Burger", image: mushroomSwissBurgerImg, category: "burger", qty: 1, price: 18 },
  { id: 11, title: "Turkey Burger", image: turkeyBurgerImg, category: "burger", qty: 1, price: 17 },
  { id: 12, title: "Lamb Burger", image: lambBurgerImg, category: "burger", qty: 1, price: 20 },
  { id: 13, title: "Paneer Burger", image: paneerBurgerImg, category: "burger", qty: 1, price: 15 },
  { id: 14, title: "Sliders (Mini Burgers)", image: slidersBurgerImg, category: "burger", qty: 1, price: 14 },
  { id: 15, title: "Vegan Burger", image: veganBurgerImg, category: "burger", qty: 1, price: 16 },

  // === PIZZA (16-30) ===
  { id: 16, title: "Margherita Pizza", image: margheritaPizzaImg, category: "pizza", qty: 1, price: 22 },
  { id: 17, title: "Pepperoni Pizza", image: pepperoniPizzaImg, category: "pizza", qty: 1, price: 25 },
  { id: 18, title: "BBQ Chicken Pizza", image: bbqChickenPizzaImg, category: "pizza", qty: 1, price: 28 },
  { id: 19, title: "Veggie Pizza", image: veggiePizzaImg, category: "pizza", qty: 1, price: 20 },
  { id: 20, title: "Hawaiian Pizza", image: hawaiianPizzaImg, category: "pizza", qty: 1, price: 24 },
  { id: 21, title: "Four Cheese Pizza", image: fourCheesePizzaImg, category: "pizza", qty: 1, price: 26 },
  { id: 22, title: "Meat Lovers Pizza", image: meatLoversPizzaImg, category: "pizza", qty: 1, price: 30 },
  { id: 23, title: "Buffalo Chicken Pizza", image: buffaloChickenPizzaImg, category: "pizza", qty: 1, price: 27 },
  { id: 24, title: "Mexican Pizza", image: mexicanPizzaImg, category: "pizza", qty: 1, price: 25 },
  { id: 25, title: "Paneer Pizza", image: paneerPizzaImg, category: "pizza", qty: 1, price: 24 },
  { id: 26, title: "Mushroom Pizza", image: mushroomPizzaImg, category: "pizza", qty: 1, price: 22 },
  { id: 27, title: "Seafood Pizza", image: seafoodPizzaImg, category: "pizza", qty: 1, price: 35 },
  { id: 28, title: "Neapolitan Pizza", image: neapolitanPizzaImg, category: "pizza", qty: 1, price: 23 },
  { id: 29, title: "Sicilian Pizza", image: sicilianPizzaImg, category: "pizza", qty: 1, price: 26 },
  { id: 30, title: "Vegan Pizza", image: veganPizzaImg, category: "pizza", qty: 1, price: 22 },

  // === CHICKEN (31-45) ===
  { id: 31, title: "Fried Chicken", image: friedChickenImg, category: "chicken", qty: 1, price: 18 },
  { id: 32, title: "Grilled Chicken", image: grilledChickenImg, category: "chicken", qty: 1, price: 20 },
  { id: 33, title: "Chicken Wings", image: chickenWingsImg, category: "chicken", qty: 1, price: 15 },
  { id: 34, title: "Chicken Nuggets", image: chickenNuggetsImg, category: "chicken", qty: 1, price: 12 },
  { id: 35, title: "Chicken Popcorn", image: chickenPopcornImg, category: "chicken", qty: 1, price: 10 },
  { id: 36, title: "Tandoori Chicken", image: tandooriChickenImg, category: "chicken", qty: 1, price: 25 },
  { id: 37, title: "Chicken Lollipop", image: chickenLollipopImg, category: "chicken", qty: 1, price: 16 },
  { id: 38, title: "Chicken Burger", image: chickenBurgerCollectionImg, category: "chicken", qty: 1, price: 14 },
  { id: 39, title: "Chicken Sandwich", image: chickenSandwichImg, category: "chicken", qty: 1, price: 13 },
  { id: 40, title: "Chicken Shawarma", image: chickenShawarmaImg, category: "chicken", qty: 1, price: 12 },
  { id: 41, title: "Chicken Tikka", image: chickenTikkaImg, category: "chicken", qty: 1, price: 22 },
  { id: 42, title: "BBQ Chicken", image: bbqChickenImg, category: "chicken", qty: 1, price: 24 },
  { id: 43, title: "Peri Peri Chicken", image: periPeriChickenImg, category: "chicken", qty: 1, price: 23 },
  { id: 44, title: "Chicken Curry", image: chickenCurrySampleImg, category: "chicken", qty: 1, price: 18 },
  { id: 45, title: "Crispy Chicken Strips", image: crispyChickenStripsImg, category: "chicken", qty: 1, price: 14 },

  // === FISH (46-60) ===
  { id: 46, title: "Fish Fry", image: fishFryImg, category: "fish", qty: 1, price: 20 },
  { id: 47, title: "Fish Curry", image: fishCurryImg, category: "fish", qty: 1, price: 22 },
  { id: 48, title: "Fish Masala", image: fishMasalaImg, category: "fish", qty: 1, price: 24 },
  { id: 49, title: "Fish Tikka", image: fishTikkaImg, category: "fish", qty: 1, price: 25 },
  { id: 50, title: "Fish 65", image: fish65Img, category: "fish", qty: 1, price: 18 },
  { id: 51, title: "Fish Finger", image: fishFingerImg, category: "fish", qty: 1, price: 15 },
  { id: 52, title: "Fish Pakora", image: fishPakoraImg, category: "fish", qty: 1, price: 16 },
  { id: 53, title: "Fish Roast", image: fishRoastImg, category: "fish", qty: 1, price: 23 },
  { id: 54, title: "Fish Pulusu", image: fishPulusuImg, category: "fish", qty: 1, price: 21 },
  { id: 55, title: "Fish Moilee", image: fishMoileeImg, category: "fish", qty: 1, price: 24 },
  { id: 56, title: "Fish Kebab", image: fishKebabImg, category: "fish", qty: 1, price: 22 },
  { id: 57, title: "Fish Cutlet", image: fishCutletImg, category: "fish", qty: 1, price: 14 },
  { id: 58, title: "Grilled Fish", image: grilledFishImg, category: "fish", qty: 1, price: 28 },
  { id: 59, title: "Pepper Fish", image: pepperFishImg, category: "fish", qty: 1, price: 25 },
  { id: 60, title: "Lemon Fish", image: lemonFishImg, category: "fish", qty: 1, price: 26 },

  // === BIRIYANI (61-75) ===
  { id: 61, title: "Chicken Biriyani", image: chickenBiriyaniImg, category: "biriyani", qty: 1, price: 18 },
  { id: 62, title: "Mutton Biriyani", image: muttonBiriyaniImg, category: "biriyani", qty: 1, price: 25 },
  { id: 63, title: "Beef Biriyani", image: beefBiriyaniImg, category: "biriyani", qty: 1, price: 22 },
  { id: 64, title: "Fish Biriyani", image: fishBiriyaniImg, category: "biriyani", qty: 1, price: 24 },
  { id: 65, title: "Egg Biriyani", image: eggBiriyaniImg, category: "biriyani", qty: 1, price: 15 },
  { id: 66, title: "Veg Biriyani", image: vegBiriyaniImg, category: "biriyani", qty: 1, price: 14 },
  { id: 67, title: "Hyderabadi Biriyani", image: hyderabadiBiriyaniImg, category: "biriyani", qty: 1, price: 20 },
  { id: 68, title: "Thalassery Biriyani", image: thalasseryBiriyaniImg, category: "biriyani", qty: 1, price: 18 },
  { id: 69, title: "Dindigul Biriyani", image: dindigulBiriyaniImg, category: "biriyani", qty: 1, price: 19 },
  { id: 70, title: "Ambur Biriyani", image: amburBiriyaniImg, category: "biriyani", qty: 1, price: 18 },
  { id: 71, title: "Kolkata Biriyani", image: kolkataBiriyaniImg, category: "biriyani", qty: 1, price: 17 },
  { id: 72, title: "Lucknowi Biriyani", image: lucknowiBiriyaniImg, category: "biriyani", qty: 1, price: 21 },
  { id: 73, title: "Paneer Biriyani", image: paneerBiriyaniImg, category: "biriyani", qty: 1, price: 16 },
  { id: 74, title: "Mushroom Biriyani", image: mushroomBiriyaniImg, category: "biriyani", qty: 1, price: 15 },
  { id: 75, title: "Prawn Biriyani", image: prawnBiriyaniImg, category: "biriyani", qty: 1, price: 26 },

  // === JUICE (76-90) ===
  { id: 76, title: "Orange Juice", image: orangeJuiceImg, category: "juice", qty: 1, price: 6 },
  { id: 77, title: "Apple Juice", image: appleJuiceImg, category: "juice", qty: 1, price: 8 },
  { id: 78, title: "Grape Juice", image: grapeJuiceImg, category: "juice", qty: 1, price: 7 },
  { id: 79, title: "Pineapple Juice", image: pineappleJuiceImg, category: "juice", qty: 1, price: 7 },
  { id: 80, title: "Watermelon Juice", image: watermelonJuiceImg, category: "juice", qty: 1, price: 6 },
  { id: 81, title: "Mango Juice", image: mangoJuiceImg, category: "juice", qty: 1, price: 8 },
  { id: 82, title: "Pomegranate Juice", image: pomegranateJuiceImg, category: "juice", qty: 1, price: 9 },
  { id: 83, title: "Lemon Juice", image: lemonJuiceImg, category: "juice", qty: 1, price: 4 },
  { id: 84, title: "Carrot Juice", image: carrotJuiceImg, category: "juice", qty: 1, price: 7 },
  { id: 85, title: "Beetroot Juice", image: beetrootJuiceImg, category: "juice", qty: 1, price: 7 },
  { id: 86, title: "Mixed Fruit Juice", image: mixedFruitJuiceImg, category: "juice", qty: 1, price: 9 },
  { id: 87, title: "Strawberry Juice", image: strawberryJuiceImg, category: "juice", qty: 1, price: 10 },
  { id: 88, title: "Kiwi Juice", image: kiwiJuiceImg, category: "juice", qty: 1, price: 11 },
  { id: 89, title: "Avocado Juice", image: avocadoJuiceImg, category: "juice", qty: 1, price: 12 },
  { id: 90, title: "Sugarcane Juice", image: sugarcaneJuiceImg, category: "juice", qty: 1, price: 5 },

  // === ICE CREAM (91-105) ===
  { id: 91, title: "Vanilla", image: vanillaImg, category: "iceCream", qty: 1, price: 6 },
  { id: 92, title: "Chocolate", image: chocolateImg, category: "iceCream", qty: 1, price: 7 },
  { id: 93, title: "Strawberry", image: strawberryImg, category: "iceCream", qty: 1, price: 7 },
  { id: 94, title: "Butterscotch", image: butterscotchImg, category: "iceCream", qty: 1, price: 8 },
  { id: 95, title: "Mango", image: mangoImg, category: "iceCream", qty: 1, price: 8 },
  { id: 96, title: "Pistachio", image: pistachioImg, category: "iceCream", qty: 1, price: 9 },
  { id: 97, title: "Black Currant", image: blackCurrantImg, category: "iceCream", qty: 1, price: 9 },
  { id: 98, title: "Cookies & Cream", image: cookiesAndCreamImg, category: "iceCream", qty: 1, price: 10 },
  { id: 99, title: "Chocolate Chip", image: chocolateChipImg, category: "iceCream", qty: 1, price: 9 },
  { id: 100, title: "Tender Coconut", image: tenderCoconutImg, category: "iceCream", qty: 1, price: 11 },
  { id: 101, title: "Kulfi", image: kulfiImg, category: "iceCream", qty: 1, price: 8 },
  { id: 102, title: "Sundae", image: sundaeImg, category: "iceCream", qty: 1, price: 12 },
  { id: 103, title: "Cone Ice Cream", image: coneIceCreamImg, category: "iceCream", qty: 1, price: 5 },
  { id: 104, title: "Ice Cream Sandwich", image: iceCreamSandwichImg, category: "iceCream", qty: 1, price: 8 },
  { id: 105, title: "Gelato", image: gelatoImg, category: "iceCream", qty: 1, price: 10 },

  // === DESSERT (106-120) ===
  { id: 106, title: "Gulab Jamun", image: gulabJamunImg, category: "dessert", qty: 1, price: 8 },
  { id: 107, title: "Rasgulla", image: rasgullaImg, category: "dessert", qty: 1, price: 7 },
  { id: 108, title: "Brownie", image: brownieImg, category: "dessert", qty: 1, price: 10 },
  { id: 109, title: "Chocolate Cake", image: chocolateCakeImg, category: "dessert", qty: 1, price: 12 },
  { id: 110, title: "Cup Cake", image: cupCakeImg, category: "dessert", qty: 1, price: 6 },
  { id: 111, title: "Donut", image: donutImg, category: "dessert", qty: 1, price: 5 },
  { id: 112, title: "Pastry", image: pastryImg, category: "dessert", qty: 1, price: 8 },
  { id: 113, title: "Cheesecake", image: cheesecakeImg, category: "dessert", qty: 1, price: 14 },
  { id: 114, title: "Ice Cream Sundae", image: iceCreamSundaeImg, category: "dessert", qty: 1, price: 12 },
  { id: 115, title: "Pudding", image: dessertImage, category: "dessert", qty: 1, price: 9 }, // No specific asset found
  { id: 116, title: "Fruit Salad", image: fruitSaladImg, category: "dessert", qty: 1, price: 11 },
  { id: 117, title: "Tiramisu", image: tiramisuImg, category: "dessert", qty: 1, price: 15 },
  { id: 118, title: "Macaron", image: macaronImg, category: "dessert", qty: 1, price: 4 },
  { id: 119, title: "Halwa", image: halwaImg, category: "dessert", qty: 1, price: 10 },
  { id: 120, title: "Payasam", image: payasamImg, category: "dessert", qty: 1, price: 9 },

  // === NOODLES (121-135) ===
  { id: 121, title: "Veg Noodles", image: vegNoodlesImg, category: "noodles", qty: 1, price: 12 },
  { id: 122, title: "Chicken Noodles", image: chickenNoodlesImg, category: "noodles", qty: 1, price: 14 },
  { id: 123, title: "Egg Noodles", image: eggNoodlesImg, category: "noodles", qty: 1, price: 13 },
  { id: 124, title: "Schezwan Noodles", image: schezwanNoodlesImg, category: "noodles", qty: 1, price: 15 },
  { id: 125, title: "Hakka Noodles", image: hakkaNoodlesImg, category: "noodles", qty: 1, price: 14 },
  { id: 126, title: "Singapore Noodles", image: singaporeNoodlesImg, category: "noodles", qty: 1, price: 16 },
  { id: 127, title: "Chow Mein", image: chowMeinImg, category: "noodles", qty: 1, price: 13 },
  { id: 128, title: "Ramen", image: ramenImg, category: "noodles", qty: 1, price: 18 },
  { id: 129, title: "Udon Noodles", image: udonNoodlesImg, category: "noodles", qty: 1, price: 20 },
  { id: 130, title: "Soba Noodles", image: sobaNoodlesImg, category: "noodles", qty: 1, price: 19 },
  { id: 131, title: "Garlic Noodles", image: garlicNoodlesImg, category: "noodles", qty: 1, price: 14 },
  { id: 132, title: "Seafood Noodles", image: seafoodNoodlesImg, category: "noodles", qty: 1, price: 22 },
  { id: 133, title: "Spicy Noodles", image: spicyNoodlesImg, category: "noodles", qty: 1, price: 15 },
  { id: 134, title: "Butter Noodles", image: butterNoodlesImg, category: "noodles", qty: 1, price: 12 },
  { id: 135, title: "Pan Fried Noodles", image: panFriedNoodlesImg, category: "noodles", qty: 1, price: 16 },

  // === CURRY (136-150) ===
  { id: 136, title: "Chicken Curry", image: chickenCurryImg, category: "curry", qty: 1, price: 18 },
  { id: 137, title: "Mutton Curry", image: muttonCurryImg, category: "curry", qty: 1, price: 24 },
  { id: 138, title: "Fish Curry", image: fishCurryFromCurryImg, category: "curry", qty: 1, price: 22 },
  { id: 139, title: "Egg Curry", image: eggCurryImg, category: "curry", qty: 1, price: 15 },
  { id: 140, title: "Vegetable Curry", image: vegetableCurryImg, category: "curry", qty: 1, price: 14 },
  { id: 141, title: "Paneer Butter Masala", image: paneerButterMasalaImg, category: "curry", qty: 1, price: 16 },
  { id: 142, title: "Kadai Chicken", image: kadaiChickenImg, category: "curry", qty: 1, price: 20 },
  { id: 143, title: "Chettinad Chicken", image: chettinadChickenImg, category: "curry", qty: 1, price: 21 },
  { id: 144, title: "Kurma", image: kurmaImg, category: "curry", qty: 1, price: 15 },
  { id: 145, title: "Sambar", image: sambarImg, category: "curry", qty: 1, price: 10 },
  { id: 146, title: "Rasam", image: rasamImg, category: "curry", qty: 1, price: 8 },
  { id: 147, title: "Dal Curry", image: dalCurryImg, category: "curry", qty: 1, price: 12 },
  { id: 148, title: "Butter Chicken", image: butterChickenImg, category: "curry", qty: 1, price: 22 },
  { id: 149, title: "Pepper Chicken", image: pepperChickenImg, category: "curry", qty: 1, price: 19 },
  { id: 150, title: "Coconut Curry", image: coconutCurryImg, category: "curry", qty: 1, price: 16 },

  // === RICE (151-165) ===
  { id: 151, title: "Plain Rice", image: plainRiceImg, category: "rice", qty: 1, price: 5 },
  { id: 152, title: "Fried Rice", image: friedRiceImg, category: "rice", qty: 1, price: 12 },
  { id: 153, title: "Egg Fried Rice", image: eggFriedRiceImg, category: "rice", qty: 1, price: 13 },
  { id: 154, title: "Chicken Fried Rice", image: chickenFriedRiceImg, category: "rice", qty: 1, price: 15 },
  { id: 155, title: "Veg Fried Rice", image: vegFriedRiceImg, category: "rice", qty: 1, price: 12 },
  { id: 156, title: "Ghee Rice", image: gheeRiceImg, category: "rice", qty: 1, price: 14 },
  { id: 157, title: "Jeera Rice", image: jeeraRiceImg, category: "rice", qty: 1, price: 13 },
  { id: 158, title: "Lemon Rice", image: lemonRiceImg, category: "rice", qty: 1, price: 11 },
  { id: 159, title: "Tomato Rice", image: tomatoRiceImg, category: "rice", qty: 1, price: 11 },
  { id: 160, title: "Curd Rice", image: curdRiceImg, category: "rice", qty: 1, price: 10 },
  { id: 161, title: "Coconut Rice", image: coconutRiceImg, category: "rice", qty: 1, price: 12 },
  { id: 162, title: "Sambar Rice", image: sambarRiceImg, category: "rice", qty: 1, price: 11 },
  { id: 163, title: "Rasam Rice", image: rasamRiceImg, category: "rice", qty: 1, price: 10 },
  { id: 164, title: "Pulao", image: pulaoImg, category: "rice", qty: 1, price: 14 },
  { id: 165, title: "Khichdi", image: khichdiImg, category: "rice", qty: 1, price: 9 },

  // === POROTA / PAROTTA (166-180) ===
  { id: 166, title: "Plain Parotta", image: plainParottaImg, category: "porota", qty: 1, price: 4 },
  { id: 167, title: "Egg Parotta", image: eggParottaImg, category: "porota", qty: 1, price: 6 },
  { id: 168, title: "Chicken Parotta", image: chickenParottaImg, category: "porota", qty: 1, price: 12 },
  { id: 169, title: "Beef Parotta", image: beefParottaImg, category: "porota", qty: 1, price: 14 },
  { id: 170, title: "Kothu Parotta", image: kothuParottaImg, category: "porota", qty: 1, price: 14 },
  { id: 171, title: "Veg Kothu Parotta", image: vegKothuParottaImg, category: "porota", qty: 1, price: 12 },
  { id: 172, title: "Chilli Parotta", image: chilliParottaImg, category: "porota", qty: 1, price: 10 },
  { id: 173, title: "Bun Parotta", image: bunParottaImg, category: "porota", qty: 1, price: 5 },
  { id: 174, title: "Coin Parotta", image: coinParottaImg, category: "porota", qty: 1, price: 4 },
  { id: 175, title: "Malabar Parotta", image: malabarParottaImg, category: "porota", qty: 1, price: 5 },
  { id: 176, title: "Stuffed Parotta", image: stuffedParottaImg, category: "porota", qty: 1, price: 8 },
  { id: 177, title: "Cheese Parotta", image: cheeseParottaImg, category: "porota", qty: 1, price: 10 },
  { id: 178, title: "Paneer Parotta", image: paneerParottaImg, category: "porota", qty: 1, price: 9 },
  { id: 179, title: "Wheat Parotta", image: wheatParottaImg, category: "porota", qty: 1, price: 6 },
  { id: 180, title: "Nool Parotta", image: noolParottaImg, category: "porota", qty: 1, price: 6 }
];

export const categoryData = [
  {
    id: 1,
    title: "All",
    category: "all",
    qty: 1,
    icon: CiGrid41,
  },

  {
    id: 2,
    title: "Burger",
    category: "burger",
    qty: 1,
    icon: FaHamburger,
  },

  {
    id: 3,
    title: "Pizza",
    category: "pizza",
    qty: 1,
    icon: CiPizza,
  },

  {
    id: 4,
    title: "Fish",
    category: "fish",
    qty: 1,
    icon: FaFish,
  },

  {
    id: 5,
    title: "Ice Cream",
    category: "iceCream",
    qty: 1,
    icon: CiIceCream,
  },

  {
    id: 6,
    title: "Drinks",
    category: "drink",
    qty: 1,
    icon: CiCoffeeCup,
  },
];

export const ourTeamData = [
  { id: 1, image: teamImage1, name: "Rahman Khan", title: "Manager" },
  { id: 2, image: teamImage2, name: "Ravi Verma", title: "Chef" },
  { id: 3, image: teamImage3, name: "Joseph Vijay", title: "Chef" },
];

export const blogData = [
  {
    id: 1,
    title: "10 Reasons to Eat Healthy",
    description: "Eating good food makes you feel strong and happy.",
    image: blogImage1,
  },
  {
    id: 2,
    title: "The Best Burger Recipe",
    description: "Learn how to make a tasty burger at home.",
    image: blogImage2,
  },

  {
    id: 3,
    title: "Soft Pretzels with Cheese",
    description: "A delicious snack for any time of the day.",
    image: blogImage3,
  },

  {
    id: 4,
    title: "Easy Pizza Toast",
    description: "Make a quick and yummy pizza snack.",
    image: blogImage4,
  },

  {
    id: 5,
    title: "Vegan Cinnamon Rolls",
    description: "Sweet rolls made without milk or eggs.",
    image: blogImage5,
  },

  {
    id: 6,
    title: "Crispy Roasted Potatoes",
    description: "The perfect side dish for your dinner.",
    image: blogImage6,
  },

  {
    id: 7,
    title: "Simple Salsa Verde",
    description: "A fresh green sauce for your tacos.",
    image: blogImage7,
  },

  {
    id: 8,
    title: "Cute Pancake Art",
    description: "Make breakfast fun with these pancake shapes.",
    image: blogImage8,
  },

  {
    id: 9,
    title: "Perfect Boiled Eggs",
    description: "How to cook eggs just the way you like them.",
    image: blogImage9,
  },

  {
    id: 10,
    title: "Soft Pretzels with Cheese",
    description: "A delicious snack for any time of the day.",
    image: blogImage10,
  },
];

export const ClientsData = [
  {
    id: 1,
    description:
      "“This is the best pizza place. I love the taste!”",
    name: "Vikram Singh",
    image: clientImage1,
  },

  {
    id: 2,
    description:
      "“Great food and great service. Thank you for the tasty meal.”",
    name: "Imran Nazir",
    image: clientImage2,
  },

  {
    id: 3,
    description:
      "“I am very happy with the food. The staff is also very nice.”",
    name: "Lakshmi Priya",
    image: clientImage3,
  },

  {
    id: 4,
    description:
      "“Best pizza in town. You must try it!”",
    name: "Anitha George",
    image: clientImage4,
  },
];
