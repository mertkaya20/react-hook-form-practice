# 📋 Sign Up Form

A controlled, accessible registration form built with React Hook Form and Tailwind CSS. Focuses on clean validation logic, reusable component patterns, and a smooth user experience.

🇹🇷 Türkçe açıklama aşağıda / Turkish description below

---

## 🚀 Features

- ✅ Real-time `onBlur` validation for each field
- 🔐 Strong password enforcement via regex (min 8 chars, uppercase, lowercase, number)
- 🔁 Password confirmation with cross-field validation using `watch()`
- 🏙️ City selection with `Controller` for controlled select inputs
- 🚻 Gender selection with mapped radio buttons
- ☑️ Terms & conditions checkbox with required validation
- ♿ Accessible error messages with `role="alert"`
- 🎨 Dynamic input styling — red border on error, blue on focus
- 🧹 Form reset on successful submission
- 🚫 `noValidate` on form to prevent browser-native validation conflicts

---

## 🛠️ Tech Stack

- **React** — UI library
- **React Hook Form** — Form state management and validation
- **Tailwind CSS** — Utility-first styling
- **Vite** — Build tool and development server

---

## 🧠 Architecture & Design Decisions

### Validation Mode

`useForm` is initialized with `mode: "onBlur"` — validation runs when the user leaves a field, not on every keystroke. This avoids premature error messages and provides a better UX.

### Regex Constants Outside the Component

`PASSWORD_REGEX` and `EMAIL_REGEX` are defined at the module level, outside the component. This prevents them from being re-created on every render.

### Reusable `ErrorMessage` Component

Instead of repeating error `<p>` tags across every field, a small `ErrorMessage` component handles rendering conditionally. It also includes `role="alert"` for screen reader accessibility.

### `getInputClass` Helper

A pure helper function that returns the correct Tailwind classes based on whether a field has an error. Keeps JSX clean and removes duplication.

### `Controller` for Select Input

The city `<select>` is wrapped with React Hook Form's `Controller`. This is the correct approach for controlled components that don't natively work with `register`.

### Gender & City as Mapped Arrays

Both the gender radio buttons and city options are driven by arrays. Adding or removing options requires changing only the data, not the JSX.

### `noValidate` on Form

Added to the `<form>` element to disable the browser's built-in HTML5 validation, ensuring React Hook Form has full control over all validation behavior.

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/mertkaya20/react-hook-form-practice.git
cd react-hook-form-practice

# Install dependencies
npm install

# Start the development server
npm run dev
```

App will be running at `http://localhost:5173`

---

## 📁 Project Structure

```
src/
└── App.jsx     # Main component — form logic, validation, and UI
```

---

## ✅ Form Fields & Validation Rules

| Field            | Type     | Validation                                            |
| ---------------- | -------- | ----------------------------------------------------- |
| First Name       | Text     | Required, min 3 characters                            |
| Email            | Email    | Required, valid email format                          |
| Password         | Password | Required, min 8 chars, uppercase + lowercase + number |
| Confirm Password | Password | Required, must match password field                   |
| City             | Select   | Required, must select an option                       |
| Gender           | Radio    | Required, must select one                             |
| Terms            | Checkbox | Must be checked                                       |

---

## 👤 Author

**Mert Kaya**
Frontend Developer
[LinkedIn](https://www.linkedin.com/in/merttkaya20/) · [GitHub](https://github.com/mertkaya20)

---

# 📋 Kayıt Formu (Türkçe)

React Hook Form ve Tailwind CSS ile geliştirilmiş, kontrollü ve erişilebilir bir kayıt formu. Temiz validasyon mantığı, yeniden kullanılabilir bileşen yapıları ve akıcı kullanıcı deneyimine odaklanır.

---

## 🚀 Özellikler

- ✅ Her alan için `onBlur` ile gerçek zamanlı validasyon
- 🔐 Regex ile güçlü şifre zorunluluğu (min 8 karakter, büyük harf, küçük harf, rakam)
- 🔁 `watch()` ile çapraz alan validasyonu — şifre eşleşme kontrolü
- 🏙️ Kontrollü select input için `Controller` ile şehir seçimi
- 🚻 Array'den map edilen radio butonlarla cinsiyet seçimi
- ☑️ Zorunlu onay gerektiren kullanım sözleşmesi checkbox'ı
- ♿ `role="alert"` ile erişilebilir hata mesajları
- 🎨 Dinamik input stilleri — hata varsa kırmızı, odakta mavi border
- 🧹 Başarılı gönderimde form sıfırlama
- 🚫 Tarayıcı validasyonu ile çakışmayı önlemek için `noValidate`

---

## 🛠️ Kullanılan Teknolojiler

- **React** — UI kütüphanesi
- **React Hook Form** — Form state yönetimi ve validasyon
- **Tailwind CSS** — Utility-first stil sistemi
- **Vite** — Build aracı ve geliştirme sunucusu

---

## 🧠 Mimari ve Tasarım Kararları

### Validasyon Modu

`useForm`, `mode: "onBlur"` ile başlatıldı — validasyon, kullanıcı alandan ayrıldığında çalışır, her tuş vuruşunda değil. Bu, erken hata mesajlarını önler ve daha iyi bir kullanıcı deneyimi sunar.

### Regex Sabitlerinin Component Dışında Tanımlanması

`PASSWORD_REGEX` ve `EMAIL_REGEX`, component dışında modül seviyesinde tanımlandı. Bu sayede her render'da yeniden oluşturulmaları engellenir.

### Yeniden Kullanılabilir `ErrorMessage` Bileşeni

Her alanda tekrar eden hata `<p>` tagları yerine, küçük bir `ErrorMessage` bileşeni koşullu render işlemini üstlenir. Ekran okuyucular için `role="alert"` da içerir.

### `getInputClass` Helper Fonksiyonu

Bir alanın hata durumuna göre doğru Tailwind sınıflarını döndüren saf bir yardımcı fonksiyon. JSX'i temiz tutar ve tekrarı ortadan kaldırır.

### Select Input için `Controller`

Şehir `<select>` alanı, React Hook Form'un `Controller`'ı ile sarmalandı. Bu, `register` ile doğal çalışmayan kontrollü bileşenler için doğru yaklaşımdır.

### Cinsiyet ve Şehir Seçeneklerinin Array'den Map Edilmesi

Hem cinsiyet radio butonları hem de şehir seçenekleri array'lerden üretilir. Seçenek eklemek veya çıkarmak için yalnızca veriyi güncellemeniz yeterlidir.

### Form'da `noValidate`

Tarayıcının yerleşik HTML5 validasyonunu devre dışı bırakmak için `<form>` elementine eklendi. Bu sayede tüm validasyon kontrolü React Hook Form'da kalır.

---

## 📦 Kurulum

```bash
# Repoyu klonla
git clone https://github.com/mertkaya20/react-hook-form-practice.git
cd react-hook-form-practice

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Uygulama `http://localhost:5173` adresinde çalışacak

---

## 📁 Proje Yapısı

```
src/
└── App.jsx     # Ana bileşen — form mantığı, validasyon ve arayüz
```

---

## ✅ Form Alanları ve Validasyon Kuralları

| Alan         | Tip      | Validasyon                                          |
| ------------ | -------- | --------------------------------------------------- |
| Ad           | Metin    | Zorunlu, minimum 3 karakter                         |
| E-posta      | Email    | Zorunlu, geçerli email formatı                      |
| Şifre        | Şifre    | Zorunlu, min 8 karakter, büyük + küçük harf + rakam |
| Şifre Tekrar | Şifre    | Zorunlu, şifre alanıyla eşleşmeli                   |
| Şehir        | Select   | Zorunlu, bir seçenek seçilmeli                      |
| Cinsiyet     | Radio    | Zorunlu, bir seçenek seçilmeli                      |
| Sözleşme     | Checkbox | İşaretlenmiş olmalı                                 |

---

## 👤 Geliştirici

**Mert Kaya**
Frontend Developer
[LinkedIn](https://www.linkedin.com/in/merttkaya20/) · [GitHub](https://github.com/mertkaya20)
