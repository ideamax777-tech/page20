const gulp = require('gulp');

// Ця задача копіює і HTML, і JS файли одночасно
exports.copyFiles = async () => {
    return gulp.src(['app/*.html', 'app/*.js']) // беремо всі html та js з папки app
        .pipe(gulp.dest('public'));             // кладемо їх у папку public
};