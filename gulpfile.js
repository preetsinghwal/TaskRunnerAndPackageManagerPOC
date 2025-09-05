const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const uglify = require('gulp-uglify');
const browserSync = require('browser-sync').create();
const imagemin = require('gulp-imagemin');
const del = require('del');

// Compile SCSS to CSS
function styles() {
  return gulp.src('src/scss/*.scss')
    .pipe(sass({ outputStyle: 'compressed' }).on('error', sass.logError))
    .pipe(gulp.dest('dist'))
    .pipe(browserSync.stream());
}

// Minify JavaScript
function scripts() {
  return gulp.src('src/js/*.js')
    .pipe(uglify())
    .pipe(gulp.dest('dist'))
    .pipe(browserSync.stream());
}

// Optimize Images
function images() {
  return gulp.src('src/images/*')
    .pipe(imagemin())
    .pipe(gulp.dest('dist/images'));
}

// Clean dist folder
function clean() {
  return del(['dist/**', '!dist']);
}

// Watch and Serve
function serve() {
  browserSync.init({ server: './' });
  gulp.watch('src/scss/*.scss', styles);
  gulp.watch('src/js/*.js', scripts);
  gulp.watch('src/images/*', images);
  gulp.watch('*.html').on('change', browserSync.reload);
}

// Default task
exports.default = gulp.series(
  clean,
  gulp.parallel(styles, scripts, images),
  serve
);
