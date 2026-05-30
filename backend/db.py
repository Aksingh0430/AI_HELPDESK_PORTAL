import oracledb
def get_connection():
    connection = oracledb.connect(
        user="system",
        password="123456",
        dsn="host.docker.internal:1521/XE"
    )
    return connection