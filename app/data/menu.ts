import type { MenuItem } from "~/types/menu";

export const menuItems: MenuItem[] = [
  {
    slug: "classic-club",
    name: "Classic Club",
    shortDescription: "Triple-decker with turkey, bacon, lettuce & tomato.",
    fullDescription:
      "Our signature triple-decker club sandwich stacked with sliced roasted turkey, crispy smoked bacon, fresh romaine lettuce, ripe tomato, and cheddar cheese between three slices of golden-toasted white bread. Served with a side of house-made garlic aioli.",
    price: 48000,
    image: "/images/classic-club.png",
    tags: ["Bestseller", "Poultry"],
  },
  {
    slug: "chicken-avocado",
    name: "Chicken Avocado",
    shortDescription: "Grilled chicken breast with creamy avocado & arugula.",
    fullDescription:
      "Tender herb-marinated grilled chicken breast paired with ripe Hass avocado slices, peppery arugula, vine-ripened tomato, and a drizzle of lemon-herb vinaigrette on artisan whole-grain bread. A perfect balance of protein and freshness.",
    price: 52000,
    image: "/images/chicken-avocado.png",
    tags: ["Healthy", "Poultry"],
  },
  {
    slug: "smoked-salmon-bagel",
    name: "Smoked Salmon Bagel",
    shortDescription:
      "Norwegian salmon, cream cheese, capers & dill on a toasted bagel.",
    fullDescription:
      "Premium cold-smoked Norwegian salmon draped over a generous spread of whipped cream cheese, finished with briny capers, thin red onion rings, and fragrant fresh dill — all on a perfectly toasted sesame bagel. A brunch classic elevated.",
    price: 65000,
    image: "/images/smoked-salmon.png",
    tags: ["Premium", "Seafood"],
  },
  {
    slug: "caprese-panini",
    name: "Caprese Panini",
    shortDescription: "Fresh mozzarella, tomato, basil & balsamic on ciabatta.",
    fullDescription:
      "Thick slices of creamy buffalo mozzarella layered with vine-ripe tomatoes and fragrant basil leaves, drizzled with aged balsamic reduction and extra-virgin olive oil, pressed to perfection in a rustic ciabatta. Simple, Italian, extraordinary.",
    price: 45000,
    image: "/images/caprese-panini.png",
    tags: ["Vegetarian", "Italian"],
  },
  {
    slug: "bbq-pulled-pork",
    name: "BBQ Pulled Pork",
    shortDescription:
      "Slow-cooked pulled pork with tangy BBQ sauce & coleslaw.",
    fullDescription:
      "Twelve-hour slow-smoked pulled pork shoulder tossed in our house-made tangy-sweet BBQ sauce, topped with crunchy apple cider coleslaw and dill pickle chips, all nestled in a pillowy brioche bun. Bold, smoky, and deeply satisfying.",
    price: 55000,
    image: "/images/bbq-pulled-pork.png",
    tags: ["Bestseller", "BBQ"],
  },
  {
    slug: "veggie-garden",
    name: "Veggie Garden",
    shortDescription:
      "Hummus, roasted peppers, cucumber & sprouts on multigrain.",
    fullDescription:
      "A garden-fresh celebration of roasted bell peppers, crisp cucumber, baby spinach, shredded carrots, and crunchy alfalfa sprouts spread over a generous layer of house-made roasted garlic hummus on hearty multigrain bread. 100 % plant-powered goodness.",
    price: 42000,
    image: "/images/veggie-garden.png",
    tags: ["Vegan", "Healthy"],
  },
];
