/**
 * Central image registry.
 * Static imports give next/image intrinsic dimensions + automatic blur
 * placeholders, so every photograph fades in from its own average tone.
 */
import type { StaticImageData } from "next/image";
import coffee_beans from "@/assets/images/coffee-beans.jpg";
import coffee_cappuccino from "@/assets/images/coffee-cappuccino.jpg";
import coffee_cold from "@/assets/images/coffee-cold.jpg";
import coffee_espresso from "@/assets/images/coffee-espresso.jpg";
import coffee_signature from "@/assets/images/coffee-signature.jpg";
import craft_bakery from "@/assets/images/craft-bakery.jpg";
import craft_beans from "@/assets/images/craft-beans.jpg";
import craft_bread from "@/assets/images/craft-bread.jpg";
import craft_dough from "@/assets/images/craft-dough.jpg";
import craft_hands from "@/assets/images/craft-hands.jpg";
import dish_beef from "@/assets/images/dish-beef.jpg";
import dish_dessert from "@/assets/images/dish-dessert.jpg";
import dish_greens from "@/assets/images/dish-greens.jpg";
import dish_pancake from "@/assets/images/dish-pancake.jpg";
import dish_salmon from "@/assets/images/dish-salmon.jpg";
import exp_coffee from "@/assets/images/exp-coffee.jpg";
import exp_dinner from "@/assets/images/exp-dinner.jpg";
import exp_lunch from "@/assets/images/exp-lunch.jpg";
import exp_morning from "@/assets/images/exp-morning.jpg";
import exp_sunset from "@/assets/images/exp-sunset.jpg";
import exterior_night from "@/assets/images/exterior-night.jpg";
import exterior_street from "@/assets/images/exterior-street.jpg";
import hero_room from "@/assets/images/hero-room.jpg";
import kitchen_pass from "@/assets/images/kitchen-pass.jpg";
import menu_board from "@/assets/images/menu-board.jpg";
import menu_bread from "@/assets/images/menu-bread.jpg";
import menu_brunch from "@/assets/images/menu-brunch.jpg";
import menu_cocktail from "@/assets/images/menu-cocktail.jpg";
import menu_green from "@/assets/images/menu-green.jpg";
import menu_pasta from "@/assets/images/menu-pasta.jpg";
import menu_plated from "@/assets/images/menu-plated.jpg";
import menu_soup from "@/assets/images/menu-soup.jpg";
import menu_steak from "@/assets/images/menu-steak.jpg";
import menu_toast from "@/assets/images/menu-toast.jpg";
import menu_wine from "@/assets/images/menu-wine.jpg";
import people_baker from "@/assets/images/people-baker.jpg";
import people_chef from "@/assets/images/people-chef.jpg";
import people_founder from "@/assets/images/people-founder.jpg";
import signature_plate from "@/assets/images/signature-plate.jpg";
import space_bar from "@/assets/images/space-bar.jpg";
import space_cafe from "@/assets/images/space-cafe.jpg";
import space_hall from "@/assets/images/space-hall.jpg";
import space_warm from "@/assets/images/space-warm.jpg";
import space_window from "@/assets/images/space-window.jpg";

export const images = {
  "coffee-beans": coffee_beans,
  "coffee-cappuccino": coffee_cappuccino,
  "coffee-cold": coffee_cold,
  "coffee-espresso": coffee_espresso,
  "coffee-signature": coffee_signature,
  "craft-bakery": craft_bakery,
  "craft-beans": craft_beans,
  "craft-bread": craft_bread,
  "craft-dough": craft_dough,
  "craft-hands": craft_hands,
  "dish-beef": dish_beef,
  "dish-dessert": dish_dessert,
  "dish-greens": dish_greens,
  "dish-pancake": dish_pancake,
  "dish-salmon": dish_salmon,
  "exp-coffee": exp_coffee,
  "exp-dinner": exp_dinner,
  "exp-lunch": exp_lunch,
  "exp-morning": exp_morning,
  "exp-sunset": exp_sunset,
  "exterior-night": exterior_night,
  "exterior-street": exterior_street,
  "hero-room": hero_room,
  "kitchen-pass": kitchen_pass,
  "menu-board": menu_board,
  "menu-bread": menu_bread,
  "menu-brunch": menu_brunch,
  "menu-cocktail": menu_cocktail,
  "menu-green": menu_green,
  "menu-pasta": menu_pasta,
  "menu-plated": menu_plated,
  "menu-soup": menu_soup,
  "menu-steak": menu_steak,
  "menu-toast": menu_toast,
  "menu-wine": menu_wine,
  "people-baker": people_baker,
  "people-chef": people_chef,
  "people-founder": people_founder,
  "signature-plate": signature_plate,
  "space-bar": space_bar,
  "space-cafe": space_cafe,
  "space-hall": space_hall,
  "space-warm": space_warm,
  "space-window": space_window,
} satisfies Record<string, StaticImageData>;

export type ImageKey = keyof typeof images;

export const img = (key: ImageKey): StaticImageData => images[key];
