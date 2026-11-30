const restaurantData = [
  {
    "id": "pizza-plus",
    "html": "\n<img alt=\"image\" class=\"card-image\" src=\"img/pizza-plus/preview.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title\">Піца плюс</h3>\n<span class=\"card-tag tag\">50 хвилин</span>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">від 200 ₴</div>\n<div class=\"category\">Піца</div>\n</div>\n<!-- /.card-info -->\n</div>\n<!-- /.card-text -->\n",
    "title": "Піца плюс",
    "info": "\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">від 200 ₴</div>\n<div class=\"category\">Піца</div>\n"
  },
  {
    "id": "tanuki",
    "html": "\n<img alt=\"image\" class=\"card-image\" src=\"img/tanuki/preview.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title\">Танукі</h3>\n<span class=\"card-tag tag\">60 хвилин</span>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 1 200 ₴</div>\n<div class=\"category\">Суші, роли</div>\n</div>\n<!-- /.card-info -->\n</div>\n<!-- /.card-text -->\n",
    "title": "Танукі",
    "info": "\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 1 200 ₴</div>\n<div class=\"category\">Суші, роли</div>\n"
  },
  {
    "id": "food-band",
    "html": "\n<img alt=\"image\" class=\"card-image\" src=\"img/food-band/preview.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title\">FoodBand</h3>\n<span class=\"card-tag tag\">40 </span>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 150 ₴</div>\n<div class=\"category\">Піца</div>\n</div>\n<!-- /.card-info -->\n</div>\n<!-- /.card-text -->\n",
    "title": "FoodBand",
    "info": "\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 150 ₴</div>\n<div class=\"category\">Піца</div>\n"
  },
  {
    "id": "palki-skalki",
    "html": "\n<img alt=\"image\" class=\"card-image\" src=\"img/palki-skalki/preview.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title\">Ikigai</h3>\n<span class=\"card-tag tag\">55 хвилин</span>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 250 ₴</div>\n<div class=\"category\">Піца</div>\n</div>\n<!-- /.card-info -->\n</div>\n<!-- /.card-text -->\n",
    "title": "Ikigai",
    "info": "\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 250 ₴</div>\n<div class=\"category\">Піца</div>\n"
  },
  {
    "id": "gusi-lebedi",
    "html": "\n<img alt=\"image\" class=\"card-image\" src=\"img/gusi-lebedi/preview.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title\">Пузата хата</h3>\n<span class=\"card-tag tag\">75 хвилин</span>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 300 ₴</div>\n<div class=\"category\">Українські страви</div>\n</div>\n<!-- /.card-info -->\n</div>\n<!-- /.card-text -->\n",
    "title": "Пузата хата",
    "info": "\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 300 ₴</div>\n<div class=\"category\">Українські страви</div>\n"
  },
  {
    "id": "pizza-burger",
    "html": "\n<img alt=\"image\" class=\"card-image\" src=\"img/pizza-burger/preview.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title\">PizzaBurger</h3>\n<span class=\"card-tag tag\">45 хвилин</span>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 700 ₴</div>\n<div class=\"category\">Піца</div>\n</div>\n<!-- /.card-info -->\n</div>\n<!-- /.card-text -->\n",
    "title": "PizzaBurger",
    "info": "\n<div class=\"rating\">\n\t\t\t\t\t\t\t\t\t4.5\n\t\t\t\t\t\t\t\t</div>\n<div class=\"price\">От 700 ₴</div>\n<div class=\"category\">Піца</div>\n"
  }
];
const pizzaGoods = [
  "\n<img alt=\"image\" class=\"card-image\" src=\"img/pizza-plus/pizza-vesuvius.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title card-title-reg\">Піца Везувій</h3>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"ingredients\">Соус томатний, сир «Моцарелла», шинка, пепероні, перець\n\t\t\t\t\t\t\t\t\t«Халапіння», соус «Тобаско», томати.\n\t\t\t\t\t\t\t\t</div>\n</div>\n<!-- /.card-info -->\n<div class=\"card-buttons\">\n<button class=\"button button-primary button-add-cart\">\n<span class=\"button-card-text\">У кошик</span>\n<span class=\"button-cart-svg\"></span>\n</button>\n<strong class=\"card-price-bold\">545 ₴</strong>\n</div>\n</div>\n<!-- /.card-text -->\n",
  "\n<img alt=\"image\" class=\"card-image\" src=\"img/pizza-plus/pizza-girls.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title card-title-reg\">Піца BBQ</h3>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"ingredients\">Соус томатний, пісне тісто, нежирний сир, кукурудза, цибуля,\n\t\t\t\t\t\t\t\t\tмаслини,\n\t\t\t\t\t\t\t\t\tгриби, помідори, болгарський перець\n\t\t\t\t\t\t\t\t</div>\n</div>\n<!-- /.card-info -->\n<div class=\"card-buttons\">\n<button class=\"button button-primary button-add-cart\">\n<span class=\"button-card-text\">У кошик</span>\n<span class=\"button-cart-svg\"></span>\n</button>\n<strong class=\"card-price-bold\">150 ₴</strong>\n</div>\n</div>\n<!-- /.card-text -->\n",
  "\n<img alt=\"image\" class=\"card-image\" src=\"img/pizza-plus/pizza-oleole.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title card-title-reg\">Піца Оле-Оле</h3>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"ingredients\">Соус томатний, сир «Моцарелла», черрі, маслини, зелень, майонез\n\t\t\t\t\t\t\t\t</div>\n</div>\n<!-- /.card-info -->\n<div class=\"card-buttons\">\n<button class=\"button button-primary button-add-cart\">\n<span class=\"button-card-text\">У кошик</span>\n<span class=\"button-cart-svg\"></span>\n</button>\n<strong class=\"card-price-bold\">440 ₴</strong>\n</div>\n</div>\n<!-- /.card-text -->\n",
  "\n<img alt=\"image\" class=\"card-image\" src=\"img/pizza-plus/pizza-plus.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title card-title-reg\">Піца Плюс</h3>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"ingredients\">Соус томатний, сир «Моцарелла», сир «Чеддер», томат,\n\t\t\t\t\t\t\t\t\tпепероні,\n\t\t\t\t\t\t\t\t\tтелятина, гриби, бекон, болгарський перець.\n\t\t\t\t\t\t\t\t</div>\n</div>\n<!-- /.card-info -->\n<div class=\"card-buttons\">\n<button class=\"button button-primary button-add-cart\">\n<span class=\"button-card-text\">У кошик</span>\n<span class=\"button-cart-svg\"></span>\n</button>\n<strong class=\"card-price-bold\">405 ₴</strong>\n</div>\n</div>\n<!-- /.card-text -->\n",
  "\n<img alt=\"image\" class=\"card-image\" src=\"img/pizza-plus/pizza-hawaiian.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title card-title-reg\">Піца Гавайська</h3>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"ingredients\">Соус томатний, сир «Моцарелла», шинка, ананаси</div>\n</div>\n<!-- /.card-info -->\n<div class=\"card-buttons\">\n<button class=\"button button-primary button-add-cart\">\n<span class=\"button-card-text\">У кошик</span>\n<span class=\"button-cart-svg\"></span>\n</button>\n<strong class=\"card-price-bold\">340 ₴</strong>\n</div>\n</div>\n<!-- /.card-text -->\n",
  "\n<img alt=\"image\" class=\"card-image\" src=\"img/pizza-plus/pizza-classic.jpg\"/>\n<div class=\"card-text\">\n<div class=\"card-heading\">\n<h3 class=\"card-title card-title-reg\">Піца Класика</h3>\n</div>\n<!-- /.card-heading -->\n<div class=\"card-info\">\n<div class=\"ingredients\">Соус томатний, сир «Моцарелла», сир «Пармезан», шинка,\n\t\t\t\t\t\t\t\t\tсалямі,\n\t\t\t\t\t\t\t\t\tгриби.\n\t\t\t\t\t\t\t\t</div>\n</div>\n<!-- /.card-info -->\n<div class=\"card-buttons\">\n<button class=\"button button-primary button-add-cart\">\n<span class=\"button-card-text\">У кошик</span>\n<span class=\"button-cart-svg\"></span>\n</button>\n<strong class=\"card-price-bold\">310 ₴</strong>\n</div>\n</div>\n<!-- /.card-text -->\n"
];
