'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Products', [
      { name: 'Milk', category: 'Dairy', price: 2.5, stock: 20, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Eggs', category: 'Poultry', price: 3.0, stock: 50, createdAt: new Date(), updatedAt: new Date() }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Products', null, {});
  }
};
