# Excel Import Template Guide

This guide shows the exact format needed for importing your existing Excel data into Life Tracker.

## Excel File Structure

Your Excel file should contain separate sheets for different data types. Each sheet has specific columns that the import function expects.

## Sheet 1: Habits

**Sheet Name:** `Habits` (case-sensitive)

| Name |
|------|
| Morning Exercise |
| Read for 30 minutes |
| Drink 8 glasses of water |
| Meditate |
| Practice coding |

**Column Details:**
- **Name** (required): The name of your habit

**Example:**
```
Name
Morning Exercise
Read for 30 minutes
Drink 8 glasses of water
```

---

## Sheet 2: Goals

**Sheet Name:** `Goals` (case-sensitive)

| Title | Description | Progress | TargetDate |
|-------|-------------|----------|------------|
| Learn Spanish | Complete Duolingo course | 45 | 2026-12-31 |
| Run Marathon | Train for and complete first marathon | 20 | 2026-06-15 |
| Read 24 Books | Read 2 books per month | 8 | 2026-12-31 |
| Lose 20 pounds | Healthy weight loss through diet and exercise | 35 | 2026-08-01 |

**Column Details:**
- **Title** (required): Short title for your goal
- **Description** (optional): Detailed description
- **Progress** (optional): Number from 0-100 representing completion percentage
- **TargetDate** (optional): Target completion date in YYYY-MM-DD format

**Example:**
```
Title,Description,Progress,TargetDate
Learn Spanish,Complete Duolingo course,45,2026-12-31
Run Marathon,Train for first marathon,20,2026-06-15
```

---

## Sheet 3: Journal

**Sheet Name:** `Journal` (case-sensitive)

| Title | Content | Date |
|-------|---------|------|
| First Day of Tracking | Today I started my journey to better self-tracking. I'm excited to see the patterns emerge. | 2026-01-01 |
| Weekly Reflection | This week was challenging but rewarding. Managed to maintain my habits for 5 out of 7 days. | 2026-01-08 |
| Breakthrough Moment | Had an amazing realization about my goals today... | 2026-01-15 |

**Column Details:**
- **Title** (required): Title of journal entry
- **Content** (optional): Full text of journal entry
- **Date** (optional): Entry date in YYYY-MM-DD format or ISO format

**Example:**
```
Title,Content,Date
First Day of Tracking,Today I started tracking my life...,2026-01-01
Weekly Reflection,This week was amazing...,2026-01-08
```

---

## Creating Your Template

### Option 1: Microsoft Excel

1. Open Microsoft Excel
2. Create a new workbook
3. Rename Sheet1 to "Habits"
4. Add column header "Name" in cell A1
5. Enter your habits starting from A2
6. Create new sheets and repeat for "Goals" and "Journal"
7. Save as `.xlsx` file

### Option 2: Google Sheets

1. Open Google Sheets
2. Create a new spreadsheet
3. Name the first sheet "Habits"
4. Add your data following the format above
5. Create additional sheets for Goals and Journal
6. Download as Excel file (.xlsx): File → Download → Microsoft Excel

### Option 3: LibreOffice Calc

1. Open LibreOffice Calc
2. Create sheets following the format above
3. Save as Excel 2007-365 (.xlsx)

## Import Tips

✅ **DO:**
- Use exact sheet names (case-sensitive): "Habits", "Goals", "Journal"
- Use exact column names as shown above
- Keep data clean and consistent
- Use YYYY-MM-DD format for dates
- Save as .xlsx or .xls format

❌ **DON'T:**
- Don't use different sheet names (e.g., "Habit", "Goal")
- Don't rename columns (e.g., "Habit Name" instead of "Name")
- Don't include extra sheets (they'll be ignored)
- Don't use complex formulas in cells
- Don't merge cells or use complex formatting

## Sample Data

Here's a complete example you can copy:

### Habits Sheet
```
Name
Morning Exercise
Read for 30 minutes
Meditate
Drink water
Practice gratitude
```

### Goals Sheet
```
Title,Description,Progress,TargetDate
Learn Spanish,Complete Duolingo course,45,2026-12-31
Run Marathon,Train for first marathon,20,2026-06-15
Read 24 Books,Read 2 books per month,33,2026-12-31
Save $10000,Emergency fund goal,60,2026-12-31
```

### Journal Sheet
```
Title,Content,Date
New Beginning,"Today I decided to start tracking my life more intentionally. I've been feeling scattered lately.",2026-01-01
First Week,"Completed my first week of tracking! It's already helping me see patterns in my behavior.",2026-01-07
Reflection,"Looking back at this month, I can see how far I've come. Small steps lead to big changes.",2026-01-30
```

## After Import

After importing:
1. Check the Dashboard for imported items
2. Verify data in each tab (Habits, Goals, Journal)
3. Start adding completion dates to habits
4. Update goal progress as needed
5. Continue adding new entries

## Troubleshooting

**"No data imported"**
- Check sheet names are exactly: Habits, Goals, Journal
- Verify column headers match the template
- Ensure file is saved as .xlsx or .xls

**"Some data missing"**
- Check that required columns are present
- Verify data doesn't have empty rows at the top
- Ensure text doesn't have special characters causing parsing issues

**"Date format errors"**
- Use YYYY-MM-DD format (e.g., 2026-01-15)
- Avoid regional formats like MM/DD/YYYY

## Exporting Data

To create a backup or template:
1. Click "📤 Export Data" in the app
2. This creates an Excel file with all your current data
3. Use this as a backup or template for future imports

---

**Need Help?**

If you're having trouble with imports:
1. Start with just one sheet (e.g., Habits)
2. Use simple data first to test
3. Add more complex data once basic import works
4. Check browser console for error messages
