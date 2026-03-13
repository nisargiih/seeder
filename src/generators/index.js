const { faker } = require('@faker-js/faker');

function generate(columns, count, customFields = {}) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const record = {};
    for (const col of columns) {
      if (customFields[col.name]) {
        if (typeof customFields[col.name] === 'function') {
          record[col.name] = customFields[col.name]();
        } else {
          record[col.name] = faker[customFields[col.name]]();
        }
      } else {
        record[col.name] = generateValue(col);
      }
    }
    data.push(record);
  }
  return data;
}

function generateValue(column) {
  const { name, type } = column;
  const lowerName = name.toLowerCase();

  if (lowerName.includes('id') && type === 'integer') {
    return faker.number.int({ min: 1, max: 10000 }); // But for FK, should reference existing
  }
  if (lowerName.includes('name')) {
    return faker.person.fullName();
  }
  if (lowerName.includes('email')) {
    return faker.internet.email();
  }
  if (lowerName.includes('phone')) {
    return faker.phone.number();
  }
  if (lowerName.includes('address')) {
    return faker.location.streetAddress();
  }
  if (lowerName.includes('age')) {
    return faker.number.int({ min: 18, max: 60 });
  }
  if (lowerName.includes('date') || type.includes('date')) {
    return faker.date.past();
  }
  if (type === 'integer') {
    return faker.number.int({ min: 1, max: 100 });
  }
  if (type.includes('varchar') || type === 'text') {
    return faker.lorem.words(3);
  }
  if (type === 'boolean') {
    return faker.datatype.boolean();
  }
  // Default
  return faker.lorem.word();
}

module.exports = { generate };