import stardog
from pathlib import Path

# specify our endpoint, username, and password
# default values are provided, be sure to change if necessary

conn_details = {
  'endpoint': 'https://sd-b035654c.stardog.cloud:5820',
  'username': 'moneyice@163.com',
  'password': 'qqqq1111qqqq'
}

db_name='ASC'
# create a new admin connection
with stardog.Admin(**conn_details) as admin:
    # create a new database
    # db = admin.new_database(db_name)
    print('Created db')
    with stardog.Connection(db_name, **conn_details) as conn:
        conn.begin()
        # conn.add(stardog.content.File('Ontology.ttl'))
        # conn.add(stardog.content.File('ASC_data.ttl'))
        conn.commit()


