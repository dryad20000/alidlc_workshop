-- Sample Menu Data
-- UTF-8 Encoding
INSERT INTO menus (menu_name, description, price, category1, category2, is_sold_out, min_quantity, max_quantity) VALUES
('Americano', 'Strong espresso with hot water', 4500, 'Beverage', 'Coffee', false, 1, 10),
('Cafe Latte', 'Espresso with steamed milk', 5000, 'Beverage', 'Coffee', false, 1, 10),
('Cappuccino', 'Espresso with milk and foam', 5000, 'Beverage', 'Coffee', false, 1, 10),
('Vanilla Latte', 'Sweet latte with vanilla syrup', 5500, 'Beverage', 'Coffee', false, 1, 10),
('Caramel Macchiato', 'Coffee with caramel and milk', 5500, 'Beverage', 'Coffee', false, 1, 10),

('Green Tea Latte', 'Rich green tea with milk', 5000, 'Beverage', 'Tea', false, 1, 10),
('Black Tea', 'Aromatic black tea', 4000, 'Beverage', 'Tea', false, 1, 10),
('Citron Tea', 'Warm tea with fresh citron', 4500, 'Beverage', 'Tea', false, 1, 10),

('Orange Juice', 'Fresh orange juice', 4000, 'Beverage', 'Juice', false, 1, 10),
('Grapefruit Juice', 'Fresh grapefruit juice', 4500, 'Beverage', 'Juice', false, 1, 10),
('Strawberry Smoothie', 'Fresh strawberry smoothie', 5500, 'Beverage', 'Smoothie', false, 1, 10),

('Bulgogi Burger', 'Korean style beef burger', 8000, 'Meal', 'Burger', false, 1, 4),
('Cheese Burger', 'Burger with plenty of cheese', 7500, 'Meal', 'Burger', false, 1, 4),
('Shrimp Burger', 'Burger with whole shrimp', 8500, 'Meal', 'Burger', false, 1, 4),

('Kimchi Fried Rice', 'Spicy kimchi fried rice', 7000, 'Meal', 'Rice', false, 1, 4),
('Omurice', 'Fried rice wrapped in egg', 8000, 'Meal', 'Rice', false, 1, 4),

('Carbonara', 'Cream sauce pasta', 9000, 'Meal', 'Pasta', false, 1, 4),
('Tomato Pasta', 'Tomato sauce pasta', 8500, 'Meal', 'Pasta', false, 1, 4),

('Cheesecake', 'Smooth cheesecake', 6000, 'Dessert', 'Cake', false, 1, 4),
('Chocolate Cake', 'Rich chocolate cake', 6000, 'Dessert', 'Cake', false, 1, 4),
('Tiramisu', 'Italian traditional dessert', 6500, 'Dessert', 'Cake', false, 1, 4),

('Macaron', 'French traditional cookie (5pcs)', 8000, 'Dessert', 'Cookie', false, 1, 4),
('Cookie', 'Crispy cookies (5pcs)', 5000, 'Dessert', 'Cookie', false, 1, 4);

-- Sample Table Session (for testing)
INSERT INTO table_sessions (table_number, session_token, is_active) VALUES
('T01', 'test-session-token-001', true),
('T02', 'test-session-token-002', true),
('T03', 'test-session-token-003', true);
