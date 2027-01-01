export // 1. Родительский класс: Семейство растений
class PlantFamily {
  constructor(familyName, soilType, humidityLevel) {
    this.familyName = familyName; // Например: 'Ароидные' или 'Геснериевые'
    this.soilType = soilType; // Подходящий грунт для всего семейства
    this.humidityLevel = humidityLevel; // Требуемая влажность воздуха
  }

  // Общий метод с рекомендацией по уходу для всего семейства
  getCareTip() {
    return `Семейство ${this.familyName}: грунт — ${this.soilType}, влажность — ${this.humidityLevel}.`;
  }
}

// 2. Дочерний класс: Конкретный комнатный цветок (наследуется от семейства)
class IndoorFlower extends PlantFamily {
  constructor(
    familyName,
    soilType,
    humidityLevel,
    plantName,
    price,
    stock,
    lightLevel,
  ) {
    // Передаём свойства семейства в родительский constructor
    super(familyName, soilType, humidityLevel);

    // Добавляем свойства конкретного растения
    this.plantName = plantName;
    this.price = price;
    this.stock = stock;
    this.lightLevel = lightLevel;
  }

  water() {
    console.log(`Растение "${this.plantName}" (${this.familyName}) полито.`);
  }

  getInfo() {
    return `${this.plantName} [Семейство: ${this.familyName}] — ${this.price} руб. (${this.stock} шт.) | Свет: ${this.lightLevel}`;
  }
}

// 3. Класс мини-питомника «Цветочный дворик»
class FlowerCourtyard {
  constructor(title, location) {
    this.title = title;
    this.location = location;
    this.catalog = [];
  }

  addPlant(flower) {
    this.catalog.push(flower);
    console.log(`В «${this.title}» добавлено растение: ${flower.plantName}`);
  }

  showCatalog() {
    console.log(
      `\n--- Каталог мини-питомника «${this.title}» (${this.location}) ---`,
    );
    this.catalog.forEach((item, index) => {
      console.log(`${index + 1}. ${item.getInfo()}`);
    });
  }

  // Новый метод: фильтр растений по конкретному семейству
  filterByFamily(targetFamily) {
    console.log(`\n--- Растения семейства «${targetFamily}» ---`);
    const found = this.catalog.filter(
      (item) => item.familyName.toLowerCase() === targetFamily.toLowerCase(),
    );

    found.forEach((item) => {
      console.log(
        `• ${item.plantName} (${item.price} руб.) — ${item.getCareTip()}`,
      );
    });
  }
}

// --- Проверка работы в консоли ---

const myNursery = new FlowerCourtyard("Цветочный дворик", "ул. Садовая, 10");

// Создаём растения с указанием их семейства
const monstera = new IndoorFlower(
  "Ароидные",
  "Рыхлый с корой и перлитом",
  "Высокая (60-70%)",
  "Монстера Альба (черенок)",
  2500,
  3,
  "Яркий рассеянный",
);

const saintpaulia = new IndoorFlower(
  "Геснериевые",
  "Лёгкий торфяной с разрыхлителем",
  "Умеренная (45-55%)",
  "Сенполия сортовая (фиалка)",
  350,
  15,
  "Рассеянный / фитолампа",
);

const episcia = new IndoorFlower(
  "Геснериевые",
  "Лёгкий торфяной с разрыхлителем",
  "Повышенная (55-65%)",
  "Эписция акварельная",
  450,
  8,
  "Полутень / фитолампа",
);

// Добавляем в каталог
myNursery.addPlant(monstera);
myNursery.addPlant(saintpaulia);
myNursery.addPlant(episcia);

// Выводим весь ассортимент и делаем выборку по семейству
myNursery.showCatalog();
myNursery.filterByFamily("Геснериевые");
