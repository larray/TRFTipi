# Official Nextcloud plus the PHP smbclient module for SMB/CIFS external storage.
# The digest pins the exact base build. Renovate offers a new one when the
# official image is rebuilt, for example after a PHP security release.
FROM nextcloud:35.0.4-apache@sha256:8c1f902eaa3790823facb734357a6697d606ef483a19a9db2b4999635085cfe1

RUN set -eux; \
    savedAptMark="$(apt-mark showmanual)"; \
    apt-get update; \
    apt-get install -y --no-install-recommends libsmbclient-dev; \
    pecl install smbclient-1.2.0dev; \
    docker-php-ext-enable smbclient; \
    rm -rf /tmp/pear; \
    # Remove the build tools, but keep the libraries the module loads.
    apt-mark auto '.*' > /dev/null; \
    apt-mark manual $savedAptMark; \
    ldd "$(php -r 'echo ini_get("extension_dir");')"/*.so \
        | awk '/=>/ { so = $(NF-1); if (index(so, "/usr/local/") == 1) { next }; gsub("^/(usr/)?", "", so); print so }' \
        | sort -u \
        | xargs -rt dpkg-query --search \
        | awk 'sub(":$", "", $1) { print $1 }' \
        | sort -u \
        | xargs -rt apt-mark manual; \
    apt-get purge -y --auto-remove -o APT::AutoRemove::RecommendsImportant=false; \
    apt-get dist-clean; \
    php -m | grep -qx smbclient

# Turns on the External Storage app after a fresh install.
COPY --chmod=755 hooks/enable-external-storage.sh /docker-entrypoint-hooks.d/post-installation/
