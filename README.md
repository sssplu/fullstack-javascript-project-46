# Вычислитель отличий (JS)

[![hexlet-check](https://github.com/sssplu/fullstack-javascript-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/sssplu/fullstack-javascript-project-46/actions)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/fullstack-javascript
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Минимальные требования

- Node.js (версия 24 или выше)
- npm (версия 11 или выше)

## Поддерживаемые форматы файлов

- JSON

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

1. Клонируйте репозиторий и перейдите в него:

```bash
git clone https://github.com/sssplu/fullstack-javascript-project-46.git
cd fullstack-javascript-project-46
```

2. Установите зависимости и свяжите пакет глобально:

```bash
npm ci
npm link
```

## Использование

<!-- Добавьте примеры запуска и запись asciinema — именно это смотрит работодатель -->

- [Вывод справки (`-h`, `--help`) и версии (`-V`, `--version`):](https://asciinema.org/a/9aY0OGV7t5wTIFdM)

```bash
gendiff -h
gendiff -V
```

- [Сравнение двух файлов (укажите пути к файлам относительно текущей рабочей директории или абсолютные пути):](https://asciinema.org/a/JCN7Od3zNkqhjW93)

```bash
gendiff filepath1.json filepath2.json
```

## Использование как библиотеки

```js
import genDiff from "@hexlet/code";

const diff = genDiff(filepath1, filepath2);
console.log(diff);
```

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
