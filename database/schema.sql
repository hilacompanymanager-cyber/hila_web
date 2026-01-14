-- Hila Website Database Schema

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Projects table
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title_en VARCHAR(200) NOT NULL,
    title_ar VARCHAR(200) NOT NULL,
    title_de VARCHAR(200) NOT NULL,
    description_en TEXT,
    description_ar TEXT,
    description_de TEXT,
    category VARCHAR(50) NOT NULL, -- 'residential', 'commercial', 'office', 'hotel'
    before_image VARCHAR(255),
    after_image VARCHAR(255),
    gallery_images TEXT[], -- Array of image paths
    client_name VARCHAR(100),
    completion_date DATE,
    project_area DECIMAL(10,2),
    budget DECIMAL(12,2),
    status VARCHAR(20) DEFAULT 'completed', -- 'completed', 'ongoing', 'planned'
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Services table
CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    name_en VARCHAR(100) NOT NULL,
    name_ar VARCHAR(100) NOT NULL,
    name_de VARCHAR(100) NOT NULL,
    description_en TEXT,
    description_ar TEXT,
    description_de TEXT,
    price_range VARCHAR(50),
    icon VARCHAR(100),
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact messages table
CREATE TABLE contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(200),
    message TEXT NOT NULL,
    service_type VARCHAR(50),
    status VARCHAR(20) DEFAULT 'new', -- 'new', 'read', 'replied', 'closed'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chat messages table
CREATE TABLE chat_messages (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(100) NOT NULL,
    user_name VARCHAR(100),
    user_email VARCHAR(100),
    message TEXT NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments table
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    amount DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    payment_method VARCHAR(50) NOT NULL, -- 'visa', 'mastercard', 'paypal', 'crypto'
    payment_status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'completed', 'failed', 'refunded'
    transaction_id VARCHAR(100),
    project_id INTEGER REFERENCES projects(id),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Website settings table
CREATE TABLE settings (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    value_en TEXT,
    value_ar TEXT,
    value_de TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default services
INSERT INTO services (name_en, name_ar, name_de, description_en, description_ar, description_de, price_range, icon) VALUES
('Residential Design', 'التصميم السكني', 'Wohndesign', 'Complete interior design for homes and apartments', 'تصميم داخلي كامل للمنازل والشقق', 'Komplette Innenarchitektur für Häuser und Wohnungen', '$5,000 - $50,000', 'home'),
('Commercial Design', 'التصميم التجاري', 'Gewerbliches Design', 'Professional interior design for retail and commercial spaces', 'تصميم داخلي احترافي للمساحات التجارية والتجزئة', 'Professionelle Innenarchitektur für Einzelhandels- und Gewerbeflächen', '$10,000 - $100,000', 'store'),
('Office Design', 'تصميم المكاتب', 'Bürodesign', 'Modern and functional office space design', 'تصميم مساحات مكتبية حديثة وعملية', 'Modernes und funktionales Büroraumdesign', '$8,000 - $80,000', 'briefcase'),
('Hotel Design', 'تصميم الفنادق', 'Hoteldesign', 'Luxury hotel and hospitality interior design', 'تصميم داخلي فاخر للفنادق والضيافة', 'Luxuriöse Hotel- und Gastgewerbe-Innenarchitektur', '$20,000 - $200,000', 'bed');

-- Insert default settings
INSERT INTO settings (key, value_en, value_ar, value_de) VALUES
('company_name', 'Hila Architecture & Interior Design', 'هيلا للعمارة والتصميم الداخلي', 'Hila Architektur & Innenarchitektur'),
('company_description', 'Professional interior design services for residential, commercial, office and hotel projects', 'خدمات التصميم الداخلي المهنية للمشاريع السكنية والتجارية والمكتبية والفندقية', 'Professionelle Innenarchitektur-Dienstleistungen für Wohn-, Gewerbe-, Büro- und Hotelprojekte'),
('contact_email', 'info@hila-design.com', 'info@hila-design.com', 'info@hila-design.com'),
('contact_phone', '+1 (555) 123-4567', '+1 (555) 123-4567', '+1 (555) 123-4567'),
('address', '123 Design Street, Architecture City, AC 12345', '123 شارع التصميم، مدينة العمارة، AC 12345', '123 Design Straße, Architektur Stadt, AC 12345');

-- Orders and order items for user requests
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    total_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
    currency VARCHAR(3) DEFAULT 'USD',
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'paid', 'cancelled', 'completed'
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    service_id INTEGER REFERENCES services(id) ON DELETE SET NULL,
    price DECIMAL(12,2) NOT NULL DEFAULT 0,
    quantity INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ensure users can have admin flag
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT FALSE;

-- Helper: create an admin user using the provided script (run from CLI with PHP)
-- php scripts/create_admin.php admin@example.com "Your Secure Password" "Admin Name"

-- End of schema

