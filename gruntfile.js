const { option, task } = require("grunt");

module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),
        less: {
            development: {
                files: {
                    "dev/styles/main.css": "src/styles/main.less"
                }
        },
        production: {
            options: {
                compress: true
            },
            files: {
                "dist/styles/main.min.css": "src/styles/main.less"
            }
        }
        },
        watch: {
            less: {
                files: ['src/styles/**/*.less'],
                tasks: ['less:development']
            },
            html: {
                files: ['src/index.html'],
                tasks: ['replace:dev']
            }
        },
        replace: {
            dev: {
                options: {
                    patterns: [
                        { match: 'ENDERECO_CSS', 
                          replacement: './styles/main.css' 
                        },
                        { match: 'ENDERECO_JS', 
                          replacement: '../src/scripts/main.js' 
                        }
                    ]
            },
            files: [
                {
                expand: true,
                flatten: true,
                src: ['src/index.html'],
                dest: 'dev/'
                }
            ]
        },
        dist: {
                options: {
                    patterns: [
                        { match: 'ENDERECO_CSS', 
                          replacement: './styles/main.min.css' 
                        },
                        { match: 'ENDERECO_JS', 
                          replacement: './scripts/main.min.js' 
                        }
                    ]
            },
            files: [
                {
                expand: true,
                flatten: true,
                src: ['prebuild/index.html'],
                dest: 'dist/'
                }
            ]
        }
    },
    htmlmin: {
        dist: {
            options: {
                removeComments: true,
                collapseWhitespace: true
            },
            files: {
                'prebuild/index.html': 'src/index.html'
            }
        }
    },
    clean: ['prebuild'],
    uglify: {
        target: {
            files: {
                'dist/scripts/main.min.js': ['src/scripts/main.js']
            }
        }
    }
    })

    grunt.registerTask('olaGrunt', function(){
        console.log('Ola Grunt!!!');
    });

    grunt.loadNpmTasks('grunt-contrib-less'); // Carrega o plugin do LESS
    grunt.loadNpmTasks('grunt-contrib-watch'); // Carrega o plugin do Watch
    grunt.loadNpmTasks('grunt-replace'); // Carrega o plugin do replace
    grunt.loadNpmTasks('grunt-contrib-htmlmin'); // Carrega o plugin do HTMLMin
    grunt.loadNpmTasks('grunt-contrib-clean'); // Carrega o plugin do Clean
    grunt.loadNpmTasks('grunt-contrib-uglify'); // Carrega o plugin do Uglify

    grunt.registerTask('default', ['watch']);
    grunt.registerTask('build', ['less:production', 'htmlmin:dist', 'replace:dist', 'clean', 'uglify']);
    
}

//    grunt.loadNpmTasks('grunt-contrib-sass'); // Carrega o plugin do SASS
//    grunt.loadNpmTasks('grunt-concurrent'); // Carrega o plugin do Concurrent