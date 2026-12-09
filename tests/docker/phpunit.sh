#/bin/bash
# Sem --process-isolation: no PHP 8.4 o template do processo filho do PHPUnit força
# display_errors=stderr e as deprecations de compilação do core viram erro em todo teste.
/var/www/vendor/bin/phpunit -c /var/www/phpunit.xml --display-warnings $@

