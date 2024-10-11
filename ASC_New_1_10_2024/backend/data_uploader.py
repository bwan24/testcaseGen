import stardog
from flask import jsonify
 
def create_db_namedGraph(db_name, named_graph_uri, ttl_path = None):
    target_database = "AutonomousSupplyChain-DB"
    # Set your Stardog connection details
    conn_details = {
        'endpoint': 'http://localhost:5820',  # Stardog server endpoint
        'username': 'admin',
        'password': 'admin',
    }
 
    with stardog.Admin(**conn_details) as admin:
            # Check if the target database exists, if not create it
            with stardog.Admin(**conn_details) as admin:
                db_exists = False
                for db_name in admin.databases():
                    if db_name.name == target_database:
                        db_exists = True
                        break
                if not db_exists:
                    admin.new_database(target_database)
                # Read the Turtle file and store it in the source_model variable
            if ttl_path:
                with open(ttl_path, 'r') as file:
                    source_model = file.read()
                    # Create a Raw content object for the target model
                target_model = stardog.content.Raw(source_model, content_type=stardog.content_types.TURTLE)
                    # Connect to Stardog and add the target model
                with stardog.Connection(database=db_name, **conn_details) as conn:
                    conn.begin()
                    conn.add(target_model, graph_uri=named_graph_uri, server_side=False)
                    conn.commit()
 
    # return True  # Return True to indicate successful creation of database and model
    return "Model created successfully."
 
 
def load_sms_csv(sms_file_path, csv_file_path, target_database, named_graph):
    # Set your Stardog connection details
    conn_details = {
        'endpoint': 'http://localhost:5820',  # Stardog server endpoint
        'username': 'admin',
        'password': 'admin',
    }
 
    # Create a MappingFile object for the mappings
    mappings = stardog.content.MappingFile(sms_file_path)
 
    # Create an ImportFile object for the CSV file
    input_file = stardog.content.ImportFile(csv_file_path)
 
 
    # Import the CSV file using the specified mappings and named graph
    admin_conn = stardog.admin.Admin(**conn_details)
    try:
        admin_conn.import_file(target_database, mappings, input_file, named_graph=named_graph)
        # return True  # Return True to indicate successful import
        return "CSV file and SMS file imported successfully into the model."
    except Exception as e:
        # print(f"Import failed: {e}")
        return "Import failed: {e}"  # Return False to indicate import failure
 
 