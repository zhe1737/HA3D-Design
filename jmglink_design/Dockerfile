FROM docker.jmglink.cn/jmglink-ha-3d:0.1.7
WORKDIR /app
COPY storm.txt furniture-ui.txt furniture-3d.txt patch.cjs editor.txt render.txt /tmp/design/
RUN node /tmp/design/patch.cjs && node --input-type=module --check < apps/web/dist/assets/AppSelect-BgziHk7R-design175.js && node --input-type=module --check < apps/web/dist/assets/FloorplanEditor-CkCMAbzt-design175.js
