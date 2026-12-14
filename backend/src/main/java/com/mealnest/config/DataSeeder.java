package com.mealnest.config;

import com.mealnest.entity.Category;
import com.mealnest.entity.FoodItem;
import com.mealnest.entity.Role;
import com.mealnest.entity.User;
import com.mealnest.repository.CategoryRepository;
import com.mealnest.repository.FoodItemRepository;
import com.mealnest.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final FoodItemRepository foodItemRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(
        CategoryRepository categoryRepository,
        FoodItemRepository foodItemRepository,
        UserRepository userRepository,
        PasswordEncoder passwordEncoder
    ) {
        this.categoryRepository = categoryRepository;
        this.foodItemRepository = foodItemRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedUsers();
        seedCategoriesAndFoods();
    }

    private void seedUsers() {
        if (!userRepository.existsByEmail("admin@mealnest.com")) {
            User admin = new User();
            admin.setName("MealNest Admin");
            admin.setEmail("admin@mealnest.com");
            admin.setPhone("9876543210");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            admin.setEnabled(true);
            userRepository.save(admin);
        }

        if (!userRepository.existsByEmail("customer@mealnest.com")) {
            User customer = new User();
            customer.setName("Demo Customer");
            customer.setEmail("customer@mealnest.com");
            customer.setPhone("9876501234");
            customer.setPassword(passwordEncoder.encode("customer123"));
            customer.setRole(Role.CUSTOMER);
            customer.setEnabled(true);
            userRepository.save(customer);
        }
    }

    private void seedCategoriesAndFoods() {
        if (categoryRepository.count() > 0) {
            return;
        }

        Category pizza = saveCategory("Pizza", "Hand-tossed stone-baked pizzas");
        Category burgers = saveCategory("Burgers", "Juicy grilled and crispy burgers");
        Category biryani = saveCategory("Biryani", "Fragrant slow-cooked basmati rice");
        Category desserts = saveCategory("Desserts", "Warm bakes and classic sweets");
        Category drinks = saveCategory("Drinks", "Chilled shakes, coffee and coolers");

        if (foodItemRepository.count() > 0) {
            return;
        }

        foodItemRepository.saveAll(List.of(
            createFood("Margherita Pizza", "Classic cheese & basil on a hand-tossed base.", "249.00",
                "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80", pizza, true, 4.6),
            createFood("Farmhouse Pizza", "Loaded with capsicum, onion, tomato & mushroom.", "329.00",
                "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80", pizza, false, 4.5),
            createFood("Pepperoni Feast", "Double pepperoni with mozzarella drizzle.", "379.00",
                "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80", pizza, false, 4.7),
            createFood("Classic Cheese Burger", "Juicy patty, cheddar cheese & house sauce.", "149.00",
                "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80", burgers, false, 4.4),
            createFood("Double Smash Burger", "Two smashed patties, caramelized onions.", "219.00",
                "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80", burgers, true, 4.8),
            createFood("Crispy Veg Burger", "Crunchy veg patty with tangy mayo.", "129.00",
                "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80", burgers, false, 4.3),
            createFood("Hyderabadi Biryani", "Fragrant basmati rice with tender chicken.", "259.00",
                "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", biryani, true, 4.9),
            createFood("Veg Dum Biryani", "Slow-cooked rice with mixed vegetables.", "199.00",
                "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80", biryani, false, 4.4),
            createFood("Chocolate Lava Cake", "Warm cake with a gooey molten center.", "129.00",
                "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80", desserts, true, 4.8),
            createFood("New York Cheesecake", "Creamy baked cheesecake with berry compote.", "179.00",
                "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80", desserts, false, 4.6),
            createFood("Cold Coffee", "Chilled coffee blended with rich cream.", "99.00",
                "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80", drinks, false, 4.3),
            createFood("Fresh Mango Shake", "Seasonal mangoes blended with cold milk.", "119.00",
                "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80", drinks, false, 4.6)
        ));
    }

    private Category saveCategory(String name, String description) {
        Category c = new Category();
        c.setName(name);
        c.setDescription(description);
        return categoryRepository.save(c);
    }

    private FoodItem createFood(
        String name,
        String description,
        String price,
        String imageUrl,
        Category category,
        boolean featured,
        double rating
    ) {
        FoodItem item = new FoodItem();
        item.setName(name);
        item.setDescription(description);
        item.setPrice(new BigDecimal(price));
        item.setImageUrl(imageUrl);
        item.setCategory(category);
        item.setAvailable(true);
        item.setFeatured(featured);
        item.setRating(rating);
        return item;
    }
}
