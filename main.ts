import { mkdirSync, writeFileSync } from "node:fs";

// One complete, seriously upgraded fried rice recipe: day-old
// rice, screaming-hot wok, sauce painted on the pan wall.
const line =
  "Seriously Upgraded Fried Rice (serves 2): whisk 2 tbsp soy sauce, 1 tbsp oyster sauce, 1 tsp fish sauce, 1 tsp sugar and ½ tsp white pepper; set aside. Heat a wok until smoking, add 2 tbsp oil, scramble 2 eggs for 20 seconds and set aside. Stir-fry 100 g diced lap cheong (or bacon) until crisp-edged, then 3 minced garlic cloves, 2 sliced spring onion whites and ½ cup frozen peas for 30 seconds. Add 3 cups cold day-old rice; press, toss and char for 3 minutes, breaking every clump. Pour the sauce around the wok's hot wall so it sizzles and caramelises, toss through, return the egg, and finish with the onion greens, a drizzle of sesame oil and extra white pepper. Serve immediately, straight from the wok.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
