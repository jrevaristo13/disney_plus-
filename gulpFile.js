const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const cache = require('gulp-cache'); // Importe o gulp-cache

function styles() {
    return gulp.src('./src/styles/*.scss', { allowEmpty: true })
        .pipe(sass({ outputStyle: 'compressed' }))
        .pipe(gulp.dest('./dist/css'));
}

function images() {
    return gulp.src('./src/images/**/*')
        .pipe(cache(imagemin({ // Envolva o imagemin com o cache()
            verbose: true 
        })))
        .pipe(gulp.dest('./dist/images'));
}

// Nova tarefa para limpar o cache
function clearCache(done) {
    return cache.clearAll(done);
}

exports.default = gulp.parallel(styles, images);
exports.watch = function () {
    gulp.watch('./src/styles/*.scss', styles);
};
exports.clearCache = clearCache; // Exponha a tarefa de limpeza