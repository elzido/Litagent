FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY litagent ./litagent
COPY certs ./certs
COPY app.py .

# непривилегированный пользователь и каталог данных (том)
RUN useradd -m litagent && mkdir -p /data && chown -R litagent:litagent /data /app
USER litagent

# PYTHONPATH=/app: фоновые задачи запускают `python -m litagent` из каталога данных /data
ENV PYTHONPATH=/app \
    LITAGENT_DATA_DIR=/data \
    LITAGENT_HOST=0.0.0.0 \
    LITAGENT_PORT=8765

VOLUME /data
EXPOSE 8765

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD python -c "import urllib.request;urllib.request.urlopen('http://127.0.0.1:8765/health',timeout=3)" || exit 1

CMD ["python", "app.py"]
