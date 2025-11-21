# Billing Nestjs

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone git@github.com:tharsh95/billing-nestjs.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd billing-nestjs
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run start:dev
   ```

5. **Verify the code**
   To verify the code in `billing-nestjs`, run:
   ```bash
   bash verify.sh
   ```

6. **View SQLite Database**
   - Install the **SQLite Viewer** extension by Florian Klampfer.
   - Click on `database.sqlite` in the root directory to view the database contents.


   ```bash
   sqlite3 database.sqlite "DELETE FROM billing_record; DELETE FROM user_wallet; DELETE FROM user;";                    
   ```
