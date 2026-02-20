-- Migration Script: Produkte in Supabase einfügen
-- Kopiere dieses SQL und führe es im Supabase SQL Editor aus

-- 1. Zuerst die Tabelle erstellen (falls noch nicht vorhanden)
CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  specs TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  price NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index für schnellere Abfragen
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);

-- Updated_at automatisch aktualisieren
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_products_updated_at ON products;
CREATE TRIGGER update_products_updated_at 
  BEFORE UPDATE ON products 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) aktivieren
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Policies: Öffentlicher Zugriff (für Entwicklung)
DROP POLICY IF EXISTS "Allow public read" ON products;
DROP POLICY IF EXISTS "Allow public insert" ON products;
DROP POLICY IF EXISTS "Allow public update" ON products;
DROP POLICY IF EXISTS "Allow public delete" ON products;

CREATE POLICY "Allow public read" ON products FOR SELECT TO public USING (true);
CREATE POLICY "Allow public insert" ON products FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow public update" ON products FOR UPDATE TO public USING (true);
CREATE POLICY "Allow public delete" ON products FOR DELETE TO public USING (true);

-- 2. Jetzt alle 12 Produkte einfügen
INSERT INTO products (name, description, specs, stock, price) VALUES
('Gaming Maus', 'Eine ergonomische Gaming-Maus mit hoher Präzision und einstellbarer DPI. Ideal für FPS- und MOBA-Spiele, bietet sie eine langlebige Bauweise und komfortable Seitentasten für schnelles Reagieren.', 'dpi: 6400, cable length: 1.8m, color: Schwarz', 120, 25.00),
('USB-C Kabel', 'Robustes Ladekabel für Smartphones, Tablets und Laptops. Unterstützt schnelles Laden und Datenübertragung. Perfekt für den täglichen Einsatz zu Hause, im Büro oder unterwegs.', 'length: 1m, color: Weiß, type: USB-C zu USB-A', 300, 4.80),
('Mechanische Tastatur', 'Hochwertige mechanische Tastatur mit RGB-Hintergrundbeleuchtung. Die schnellen Switches sorgen für präzise Eingaben und langen Schreibkomfort. Ideal für Gamer und Vielschreiber.', 'switches: Red, connection: USB, color: Schwarz', 85, 79.90),
('HDMI Kabel', 'Ein zuverlässiges HDMI 2.1 Kabel, das gestochen scharfe Bilder in 4K und 8K Qualität liefert. Geeignet für Fernseher, Monitore, Konsolen und Projektoren. Unterstützt HDR und hohe Bildwiederholraten.', 'length: 2m, version: 2.1, color: Schwarz', 250, 12.99),
('Externe SSD', 'Leistungsstarke und kompakte externe SSD für schnelle Datenübertragung. Perfekt für große Dateien, Gaming-Bibliotheken oder als Backup-Lösung. Stoßfestes Gehäuse für den mobilen Einsatz.', 'capacity: 1TB, interface: USB 3.2, color: Silber', 60, 109.99),
('Bluetooth Kopfhörer', 'Kabellose Over-Ear Kopfhörer mit klaren Höhen und kräftigem Bass. Dank 20 Stunden Akkulaufzeit und komfortabler Ohrpolster ideal für lange Musik- oder Gaming-Sessions.', 'battery life: 20h, color: Schwarz, connection: Bluetooth 5.0', 150, 59.95),
('4K Webcam', 'Professionelle Webcam mit 4K-Auflösung und automatischer Lichtkorrekturfunktion. Perfekt für Streaming, Online-Meetings und Content Creation. Integriertes Mikrofon mit Rauschunterdrückung.', 'resolution: 4K, fps: 30, connection: USB 3.0', 95, 89.99),
('Gaming Monitor 27"', 'Ein reaktionsschneller 27-Zoll Monitor mit 144Hz Bildwiederholrate und 1ms Reaktionszeit. IPS-Panel für brillante Farben und weite Blickwinkel. FreeSync und G-Sync kompatibel.', 'size: 27 Zoll, refresh rate: 144Hz, resolution: 2560x1440', 42, 299.00),
('USB Hub 7-Port', 'Kompakter USB 3.0 Hub mit 7 Ports für maximale Konnektivität. Ideal für Laptops und PCs mit begrenzten Anschlüssen. Unterstützt Datenübertragungsraten von bis zu 5 Gbps.', 'ports: 7, version: USB 3.0, color: Schwarz', 180, 24.99),
('Laptop Ständer', 'Ergonomischer Aluminium-Ständer für Laptops von 10-17 Zoll. Verbessert die Haltung und Luftzirkulation. Zusammenklappbar und rutschfeste Gummifüße für stabilen Halt.', 'material: Aluminium, size: 10-17 Zoll, color: Silber', 210, 34.50),
('Wireless Presenter', 'Kabelloser Präsentations-Pointer mit Laserpointer und intuitiven Bedienelementen. Reichweite bis zu 30 Meter. Inklusive Transporttasche und USB-Empfänger.', 'range: 30m, battery: AAA, color: Schwarz', 75, 19.90),
('Powerbank 20000mAh', 'Hochkapazitive Powerbank mit 20000mAh für mehrfaches Laden von Smartphones und Tablets. Zwei USB-Ports und USB-C für gleichzeitiges Laden mehrerer Geräte. LED-Anzeige für Akkustand.', 'capacity: 20000mAh, ports: 2x USB-A + 1x USB-C, color: Schwarz', 135, 39.99);

-- Fertig! Überprüfe die eingefügten Daten
SELECT * FROM products ORDER BY id;
