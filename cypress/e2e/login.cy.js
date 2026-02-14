describe('Login Feature - OrangeHRM', () => {

  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/');
  });

  // TC01 - Login dengan username & password valid
  it('TC01 - Login valid', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  });

  // TC02 - Login dengan password salah
  it('TC02 - Password salah', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('salah123');
    cy.get('button[type="submit"]').click();
    cy.contains('Invalid credentials').should('be.visible');
  });

  // TC03 - Login dengan username salah
  it('TC03 - Username salah', () => {
    cy.get('input[name="username"]').type('SalahUser');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.contains('Invalid credentials').should('be.visible');
  });

  // TC04 - Login dengan karakter spesial
  it('TC04 - Karakter spesial', () => {
    cy.get('input[name="username"]').type('@@@###');
    cy.get('input[name="password"]').type('123456');
    cy.get('button[type="submit"]').click();
    cy.contains('Invalid credentials').should('be.visible');
  });

  // TC05 - Verifikasi tombol login bisa diklik
  it('TC05 - Tombol login aktif', () => {
    cy.get('button[type="submit"]').should('be.visible').and('be.enabled');
  });

  // TC06 - Redirect ke dashboard setelah login
  it('TC06 - Redirect dashboard', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
    cy.contains('Dashboard').should('be.visible');
  });

});
