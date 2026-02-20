# Supabase Integration - Implementierungsvorschlag

## 📋 Schritt-für-Schritt Anleitung

### 1. Supabase-Projekt erstellen
1. Gehe zu https://supabase.com
2. Erstelle ein neues Projekt
3. Kopiere die URL und den anon/public Key

### 2. Supabase-Client installieren
```bash
npm install @supabase/supabase-js
```

### 3. Environment-Variablen setzen
- Trage deine Supabase-Credentials in `environment.development.ts` ein
- Für Production in `environment.ts`

### 4. Datenbank-Tabelle erstellen
SQL-Script in Supabase SQL-Editor ausführen:

```sql
-- Create products table
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  specs TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "Enable read access for all users" ON products
  FOR SELECT USING (true);

-- Create policy for insert
CREATE POLICY "Enable insert for all users" ON products
  FOR INSERT WITH CHECK (true);

-- Create policy for update
CREATE POLICY "Enable update for all users" ON products
  FOR UPDATE USING (true);

-- Create policy for delete
CREATE POLICY "Enable delete for all users" ON products
  FOR DELETE USING (true);

-- Optional: Add trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_products_updated_at BEFORE UPDATE
  ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 5. Product Model erweitern
```typescript
export interface Product {
  id?: number;  // Optional für neue Produkte
  name: string;
  description: string;
  specs: string;
  stock: number;
  price: number;
  created_at?: string;
  updated_at?: string;
}
```

### 6. ProductService auf Async umstellen

**Option A: Vollständige Supabase-Integration**
- ProductService nutzt SupabaseService
- Alle Methoden werden async
- Komponenten werden mit async/await oder Observables angepasst

**Option B: Hybrid-Ansatz**
- Lokale Daten als Fallback
- Supabase für Persistenz
- Sync zwischen lokal und remote

### 7. Komponenten anpassen
- OnInit mit async/await
- Loading States hinzufügen
- Error Handling für API-Calls

## 🎯 Empfohlene Architektur

```
core/
├── services/
│   ├── supabase.service.ts      # Basis Supabase-Client
│   └── product.service.ts       # Business Logic + Supabase-Calls
├── models/
│   └── product.model.ts         # Mit id?, created_at?, updated_at?
└── interceptors/                # Optional: Error/Loading Interceptors
```

## 🔧 Nächste Schritte

1. **Supabase installieren**: `npm install @supabase/supabase-js`
2. **Credentials eintragen** in environment files
3. **Datenbank-Tabelle** erstellen
4. **Product Model** erweitern (id optional machen)
5. **ProductService** auf async umstellen
6. **Komponenten** mit async/await anpassen
7. **Loading/Error States** hinzufügen

## 💡 Zusätzliche Features

- **Realtime Subscriptions**: Live-Updates bei Änderungen
- **Storage**: Für Produktbilder
- **Auth**: Benutzer-Authentifizierung
- **RLS Policies**: Feinere Zugriffskontrolle

Soll ich mit der Implementierung beginnen?
