# Life Tracker - Personal Life Tracking Dashboard

A modern, feature-rich personal life tracker application that helps you monitor your habits, goals, mood, and journal entries. Built with vanilla JavaScript, it's lightweight, fast, and works entirely in your browser with no backend required.

## Features

### 📊 Dashboard
- Quick stats overview (active habits, goals, journal entries, current streak)
- Recent activity feed
- Weekly completion chart

### ✅ Habit Tracker
- Create and track daily habits
- Visual 7-day completion indicators
- Streak tracking with fire emoji indicators
- Click to toggle completion for each day
- Automatic streak calculation

### 🎯 Goals
- Set and track long-term goals
- Add descriptions and target dates
- Visual progress bars
- Adjust progress with interactive sliders

### 😊 Mood Tracker
- Log your daily mood with emoji selectors (😄 😊 😐 😔 😢)
- Add optional notes to mood entries
- Visualize mood trends with line charts
- Track emotional patterns over time

### 📝 Journal
- Write daily journal entries
- Title and full-text content support
- Chronologically organized entries
- Preserve your thoughts and experiences

### 📈 Analytics
- Habits completion rate (doughnut chart)
- Goals progress visualization (bar chart)
- 42-day activity calendar heat map
- Comprehensive data insights

### 🎨 UI/UX Features
- **Dark/Light Theme Toggle**: Switch between themes with one click
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern Interface**: Clean, intuitive design with smooth animations
- **Data Persistence**: All data saved in browser localStorage
- **Excel Import/Export**: Migrate from existing spreadsheets easily

## Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process or dependencies needed

### Quick Start

1. **Add Your First Habit**
   - Navigate to the "Habits" tab
   - Click "+ Add Habit"
   - Enter a habit name (e.g., "Morning Exercise")
   - Click the day dots to mark completion

2. **Set a Goal**
   - Go to the "Goals" tab
   - Click "+ Add Goal"
   - Fill in title, description, and target date
   - Use the slider to update progress

3. **Log Your Mood**
   - Visit the "Mood" tab
   - Click "+ Log Mood"
   - Select your current mood emoji
   - Add an optional note

4. **Write a Journal Entry**
   - Open the "Journal" tab
   - Click "+ New Entry"
   - Write your thoughts
   - Save to preserve the moment

## Excel Migration Guide

### Preparing Your Excel File

To import data from your existing Excel spreadsheet, format it with these sheet names:

#### Habits Sheet
| Name |
|------|
| Morning Exercise |
| Read for 30 mins |
| Meditate |

#### Goals Sheet
| Title | Description | Progress | TargetDate |
|-------|-------------|----------|------------|
| Learn Spanish | Complete Duolingo course | 45 | 2026-12-31 |
| Run Marathon | Train for first marathon | 20 | 2026-06-15 |

#### Journal Sheet
| Title | Content | Date |
|-------|---------|------|
| First Day | Today was amazing... | 2026-01-01 |
| Reflection | Looking back on... | 2026-01-10 |

### Import Process

1. Save your Excel file with the sheets formatted as above
2. Click the "📥 Import Excel" button in the header
3. Select your Excel file (.xlsx or .xls)
4. Data will be automatically imported and merged with existing data

### Export Data

Click the "📤 Export Data" button to download all your data as an Excel file with separate sheets for habits, goals, moods, and journal entries.

## Data Storage

All data is stored locally in your browser's localStorage. This means:
- ✅ No account required
- ✅ Complete privacy (data never leaves your device)
- ✅ Instant access
- ⚠️ Data is browser-specific (different browsers have separate data)
- ⚠️ Clearing browser data will delete your tracker data

**Recommendation**: Regularly export your data as backup using the "Export Data" button.

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

Requires JavaScript enabled.

## Technology Stack

- **HTML5**: Structure
- **CSS3**: Styling with CSS variables for theming
- **Vanilla JavaScript**: Application logic
- **Chart.js**: Data visualization
- **SheetJS (xlsx)**: Excel import/export functionality
- **localStorage**: Data persistence

## Features Highlights

### Modern UI/UX Improvements
- **Smooth Animations**: Fade-in effects and smooth transitions
- **Interactive Elements**: Hover effects, click feedback, and intuitive controls
- **Color-Coded Feedback**: Success (green), warning (orange), danger (red)
- **Accessibility**: Clear labels, readable fonts, and high contrast
- **Mobile-First**: Touch-friendly buttons and responsive layouts

### Data Visualization
- **Chart.js Integration**: Beautiful, interactive charts
- **Real-Time Updates**: Charts update instantly as you add data
- **Multiple Chart Types**: Bar, line, and doughnut charts
- **Activity Heatmap**: GitHub-style contribution calendar

## Customization

### Changing Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;  /* Change primary color */
    --success-color: #10b981;  /* Change success color */
    /* ... more variables */
}
```

### Adding New Tracking Categories
The modular structure makes it easy to add new tracking types by:
1. Adding a new tab in HTML
2. Creating render and add functions in JavaScript
3. Adding data structure to the main data object

## Privacy & Security

- No data is sent to any server
- No analytics or tracking
- No cookies
- All processing happens locally
- Your data stays on your device

## Tips for Best Results

1. **Be Consistent**: Check in daily for best insights
2. **Be Honest**: Accurate logging provides better patterns
3. **Review Weekly**: Use the Analytics tab to spot trends
4. **Backup Regularly**: Export your data monthly
5. **Set Realistic Goals**: Start small and build up
6. **Add Context**: Use journal notes to remember why

## Troubleshooting

### Data Not Saving
- Ensure JavaScript is enabled
- Check if browser allows localStorage
- Try clearing cache and refreshing

### Import Not Working
- Verify Excel file has correct sheet names (case-sensitive)
- Check column headers match expected format
- Ensure file is .xlsx or .xls format

### Charts Not Displaying
- Ensure internet connection (Chart.js loads from CDN)
- Check browser console for errors
- Try refreshing the page

## Future Enhancements

Potential features for future versions:
- Cloud sync option
- Multiple user profiles
- Custom habit frequencies (weekly, monthly)
- Reminders and notifications
- Data backup to Google Drive/Dropbox
- Mobile app version
- Social sharing (optional)
- Advanced analytics and insights

## Contributing

This is a personal project, but suggestions and improvements are welcome!

## License

Free to use for personal purposes. Modify as needed for your own use.

## Support

For issues or questions, please create an issue in the repository.

---

**Made with ❤️ for better self-tracking and personal growth**

Start your journey today! 🚀
