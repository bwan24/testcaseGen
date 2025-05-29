from flask import Flask,request,send_file,jsonify,Response
from flask_cors import CORS
import pandas as pd
import os
import glob
import csv
import subprocess
import zipfile
import shutil
import openai
import json
from werkzeug.utils import secure_filename
from io import BytesIO
from sms_generator_for_item import generate_sms_file
from data_uploader import create_db_namedGraph,load_sms_csv
from ontology_generator import generate_ontology
from ontology_with_mapping_generator import with_mapping_generate_ontology

from queries import get_answer_impact, get_answer_recommendation

from quantity_produced import quantity_RecommendationAgent,quantity_triggerImpactAgent
from equipment_capacity import equipment_RecommendationAgent,equipment_triggerImpactAgent

from data_connectors import get_schema, connect_to_stardog, fetch_details
from quries_chatbot import generate_sparql, generate_response, get_answer_chatbot
from extract_onto import *
from generate_json import generate_json_data


app = Flask(__name__)
app.config['TTL_UPLOAD_FOLDER'] = 'ttlgen_uploads/'
app.config['SMS_UPLOAD_FOLDER'] = 'smsgen_uploads/'
app.config['stardog_upload_folder'] = 'stardog_gen_uploads/'
CORS(app)



# proxy_server_url=https://pdcnmpraieast2.openai.azure.com/
# proxy_api_type=azure
# proxy_api_key=a6dc3574421f45cdaa2c57f3c55bf987
# proxy_api_version=2024-02-01
# proxy_backend=pdcnmprada
# proxy_deployment=pdcnmprada



# Your OpenAI API details
# openai.api_key = "a6dc3574421f45cdaa2c57f3c55bf987"
# openai.api_version = "2024-02-01"
# openai.api_type = "azure"
# openai.api_base = "https://pdcnmpraieast2.openai.azure.com/"

# Text file path
txt_path = "Dell Inspiron 15 Laptop Manufacturing Information Document.txt"

@app.route('/api/uploadfile', methods=['POST'])
def generate_new_ontology():
    ttl_file = request.files['baseline']
    ddl_file = request.files['changeFile']
    
    # print("File names are: {}, {}".format(ttl_file.filename, ddl_file.filename))

    ttl_filename = secure_filename(ttl_file.filename)
    ddl_filename = secure_filename(ddl_file.filename)

    # Build the full file paths
    ttl_file_path = os.path.join(app.config['TTL_UPLOAD_FOLDER'], ttl_filename)
    ddl_file_path = os.path.join(app.config['TTL_UPLOAD_FOLDER'], ddl_filename)

    # Save the files to the disk
    ttl_file.save(ttl_file_path)
    ddl_file.save(ddl_file_path)

    result = generate_json_data(ttl_file_path,ddl_file_path)

    return send_file(result, as_attachment=True)


@app.route('/api/uploadttlandcsvfiles', methods=['POST'])
def sms_file_generator():
    ttl_file = request.files['ttl']
    
    # print("ttl File name is: {}".format(ttl_file.filename))

    ttl_filename = secure_filename(ttl_file.filename)

    ttl_file_path = os.path.join(app.config['SMS_UPLOAD_FOLDER'], ttl_filename)

    csv_file0 = request.files['csvFile0']

    csv_filename_0 = secure_filename(csv_file0.filename)

    csv_file_path_0 = os.path.join(app.config['SMS_UPLOAD_FOLDER'], csv_filename_0)

    csv_file1 = request.files['csvFile1']

    csv_filename_1 = secure_filename(csv_file1.filename)

    csv_file_path_1 = os.path.join(app.config['SMS_UPLOAD_FOLDER'], csv_filename_1)

    ttl_file.save(ttl_file_path)
    csv_file0.save(csv_file_path_0)
    csv_file1.save(csv_file_path_1)

    result = generate_sms_file(ttl_file_path,csv_file_path_0, csv_file_path_1)

    return send_file(result, as_attachment=True)

@app.route('/api/UploadFilesToStardog', methods=['POST'])
def upload_files_to_stardog():

    sms_file = request.files['sms']
    sms_filename = secure_filename(sms_file.filename)
    sms_file_path = os.path.join(app.config['stardog_upload_folder'], sms_filename)
    sms_file.save(sms_file_path)

    csv_file = request.files['csvFile0']

    csv_filename = secure_filename(csv_file.filename)
    csv_file_path = os.path.join(app.config['stardog_upload_folder'], csv_filename)
    csv_file.save(csv_file_path)

    ttl_file = request.files.get('ttl')
    ttl_file_path = None
    if ttl_file:
        ttl_filename = secure_filename(ttl_file.filename)
        ttl_content = ttl_file.read()
        ttl_file_path = os.path.join(app.config['stardog_upload_folder'], ttl_filename)
        ttl_file.save(ttl_file_path)

    db_name = "asc-new"
    named_graph = "http://asc-new/my-target-model"
    result_create_db_namedGraph = create_db_namedGraph(db_name, named_graph, ttl_file_path)
    result_load_sms_csv = load_sms_csv(sms_file_path,csv_file_path,db_name,named_graph)
    return jsonify({'message': 'Data uploaded to stardog successfully'})

# Define the path to the folder where CSV files will be saved
folder_path = 'ScenarioFolder'
 
# Ensure the folder exists, create if it does not
os.makedirs(folder_path, exist_ok=True)
 
folder_path2 = 'BaselineFolder'
os.makedirs(folder_path2, exist_ok=True)

@app.route('/api/run-exe',methods=['POST'])
def upload_json():
    data = request.json
    # print("json data:",data)
    response = {}

    # Function to save data to CSV in the specified folder
    def save_to_csv(data, filename, fieldnames, folder):
        file_path = os.path.join(folder_path, filename)  # Full path for the file
        os.makedirs(folder, exist_ok=True)  # Ensure the folder exists
        with open(file_path, 'w', newline='') as file:
            writer = csv.DictWriter(file, fieldnames=fieldnames, delimiter=';')
            writer.writeheader()
            if isinstance(data, list):  # Handle list of data
                for item in data:
                    writer.writerow(item)
            else:
                writer.writerow(data)  # Handle single dictionary

    if "productionMode" in data:
        fieldnames = ['IsTableBased']
        save_to_csv(data['productionMode'], 'ProductionMode.csv', fieldnames,folder_path)

    if "workSchedule1" in data:
        fieldnames = ['ShiftId', 'StartingTime', 'EndingTime', 'ScheduleProperty1', 'Editable']
        save_to_csv(data['workSchedule1'], 'WorkSchedule_P1.csv', fieldnames, folder_path)

    if "processingTimeandResources" in data:
        fieldnames = ['ObjectInstance', 'ProcessingTime', 'MinNumberOfWorkers', 'NumberOfWorkers', 'MaxNumberOfWorkers', 'PlantId', 'UI_Editable']
        save_to_csv(data['processingTimeandResources'], 'ProcessingTimesAndResources.csv', fieldnames, folder_path)

    if "workSchedule2" in data:
        fieldnames = ['ShiftId', 'StartingTime', 'EndingTime', 'ScheduleProperty1', 'Editable']
        save_to_csv(data['workSchedule2'], 'WorkSchedule_P2.csv', fieldnames, folder_path)

    if "workSchedule3" in data:
        fieldnames = ['ShiftId', 'StartingTime', 'EndingTime', 'ScheduleProperty1', 'Editable']
        save_to_csv(data['workSchedule3'], 'WorkSchedule_P3.csv', fieldnames, folder_path)

    if "Baseline_ProductionMode" in data:
        fieldnames = ['IsTableBased']
        save_to_csv(data['productionMode'], 'ProductionMode.csv', fieldnames, folder_path2)
 
    if "Baseline_WorkSchedule_P1" in data:
        fieldnames = ['ShiftId', 'StartingTime', 'EndingTime', 'ScheduleProperty1', 'Editable']
        save_to_csv(data['workSchedule1'], 'WorkSchedule_P1.csv', fieldnames, folder_path2)
 
    if "Baseline_ProcessingTimesAndResources" in data:
        fieldnames = ['ObjectInstance', 'ProcessingTime', 'MinNumberOfWorkers', 'NumberOfWorkers', 'MaxNumberOfWorkers', 'PlantId', 'UI_Editable']
        save_to_csv(data['processingTimeandResources'], 'ProcessingTimesAndResources.csv', fieldnames, folder_path2)
 
    if "Baseline_WorkSchedule_P2" in data:
        fieldnames = ['ShiftId', 'StartingTime', 'EndingTime', 'ScheduleProperty1', 'Editable']
        save_to_csv(data['workSchedule2'], 'WorkSchedule_P2.csv', fieldnames, folder_path2)
 
    if "Baseline_WorkSchedule_P3" in data:
        fieldnames = ['ShiftId', 'StartingTime', 'EndingTime', 'ScheduleProperty1', 'Editable']
        save_to_csv(data['workSchedule3'], 'WorkSchedule_P3.csv', fieldnames, folder_path2)
    
    baseline_folder = 'BaselineFolder'
    scenario_folder = 'ScenarioFolder'
    run_model_test_folder = 'C:/temp/RunSimioModelTest/In'
    run_scenario_test_folder = 'C:/temp/RunsimioScenarioTest/In'
 
    # Copy files from baseline and scenario folders to respective destination folders
    copy_files(baseline_folder, run_model_test_folder)
    copy_files(scenario_folder, run_scenario_test_folder)

    spfx_file_path = 'C:/temp/RunSimioModelTest/success/ManufacturingPlantModel_v15_Baseline.spfx'
    delete_file(spfx_file_path)
    spfx_file_path2 = 'C:/temp/RunsimioScenarioTest/Success/ManufacturingPlantModel_v15_Scenario.spfx'
    delete_file(spfx_file_path2)
    

    path_to_exe1 = "C:\\ASC_New_1_10_2024\\RunSimioScheduler_Baseline\\Source\\RunSimioSchedule2\\bin\\Release\\RunSimioModel.exe"    
    path_to_exe2 = "C:\\ASC_New_1_10_2024\\RunSimioScheduler_scenario\\Source\\RunSimioSchedule2\\bin\\Release\\RunSimioModel.exe"
    
    try:
        process1 = subprocess.Popen([path_to_exe1])
        process2 = subprocess.Popen([path_to_exe2])

        process1.communicate()
        process2.communicate()

        result1 = "C:\\temp\\RunSimioModelTest\\Processing\\SimioOutputs_Exp_Experiment1_Scenario_Baseline_Rep_1.csv"
        result2 = "C:\\temp\\RunsimioScenarioTest\\Processing\\SimioOutputs_Scenario_Exp_Experiment1_Scenario_Baseline_Rep_1.csv"

        # Create a ZIP file with both output CSV files
        zip_filename = 'output_files.zip'
        zip_filepath = os.path.join('./RunSimioModelTest', zip_filename)
        # zip_filepath = os.path.join('C:\\temp\\RunSimioModelTest\\', zip_filename)
        with zipfile.ZipFile(zip_filepath, 'w') as zipf:
            zipf.write(result1, os.path.basename(result1))
            zipf.write(result2, os.path.basename(result2))
        
        # Send the ZIP file as the response
        return send_file(zip_filepath, as_attachment=True)
    
    except subprocess.CalledProcessError as e:
        return f"An error occurred while trying to run the executable: {str(e)}", 500
    except FileNotFoundError as e:
        return f"Executable not found: {str(e)}", 404
    
def copy_files(src_folder, dest_folder):
    # Ensure the destination folder exists, create if it does not
    os.makedirs(dest_folder, exist_ok=True)
    # List all files in the source folder
    for filename in os.listdir(src_folder):
        src_file_path = os.path.join(src_folder, filename)
        dest_file_path = os.path.join(dest_folder, filename)
        # Copy the file from source to destination
        shutil.copy2(src_file_path, dest_file_path)
        # print(f"Copied {src_file_path} to {dest_file_path}")

def delete_csv_files(*file_paths):
    for file_path in file_paths:
        if os.path.exists(file_path) and file_path.endswith('.csv'):
            os.remove(file_path)
            print(f"Deleted {file_path}")
        else:
            print(f"{file_path} does not exist or is not a CSV file")

# Function to delete a specific file
def delete_file(file_path):
    if os.path.exists(file_path):
        os.remove(file_path)
        print(f"Deleted file: {file_path}")
    else:
        print(f"File {file_path} does not exist")

@app.route('/api/replace-csvs', methods=['POST'])
def replace_csvs():
    # Folder containing new CSV files
    new_files_folder = 'ScenarioFolder'

    # Folder where files will be replaced
    baseline_folder = "C:\\ASC_New_1_10_2024\\frontend\\src\\views\\WhatIfScenarios\\Ftes\\Baseline"    
    
    # baseline_folder = '/Users/larissa.ho/Desktop/Dell/autonomous-supply-chain/frontend/src/views/WhatIfScenarios/Ftes/Baseline/'

    csv_filenames = ["ProcessingTimesAndResources.csv", "ProductionMode.csv", "WorkSchedule_P1.csv", "WorkSchedule_P2.csv", "WorkSchedule_P3.csv"]

    for filename in csv_filenames:
        if not os.path.exists(os.path.join(new_files_folder, filename)):
            return jsonify({'error': f'{filename} does not exist in {new_files_folder}'}), 404
 
    # Delete existing files in the baseline folder
    for filename in csv_filenames:
        file_path = os.path.join(baseline_folder, filename)
        if os.path.exists(file_path):
            os.remove(file_path)
            print(f"Deleted {file_path}")
 
    # Move new files to the baseline folder
    for filename in csv_filenames:
        src_file_path = os.path.join(new_files_folder, filename)
        dest_file_path = os.path.join(baseline_folder, filename)
        shutil.move(src_file_path, dest_file_path)
        print(f"Moved {src_file_path} to {dest_file_path}")
 
    return jsonify({'message': 'Files replaced successfully'})

@app.route('/api/save-transport', methods=['POST'])
def save_transport():
    # Folder containing new CSV files
    new_files_folder = 'simioinputfiles_transport'

    # Folder where files will be replaced
    baseline_folder = 'C:\\ASC_New_1_10_2024\\frontend\\src\\views\\WhatIfScenarios\\ProductionRouting\\Baseline'

    csv_filenames = ["AlternativeDistributionMode.csv", "ProductionReroutingMode.csv", "StockTransferMode.csv"]

    for filename in csv_filenames:
            if not os.path.exists(os.path.join(new_files_folder, filename)):
                return jsonify({'error': f'{filename} does not exist in {new_files_folder}'}), 404
    
    # Delete existing files in the baseline folder
    for filename in csv_filenames:
        file_path = os.path.join(baseline_folder, filename)
        if os.path.exists(file_path):
            os.remove(file_path)
            print(f"Deleted {file_path}")

    # Move new files to the baseline folder
    for filename in csv_filenames:
        src_file_path = os.path.join(new_files_folder, filename)
        dest_file_path = os.path.join(baseline_folder, filename)
        shutil.move(src_file_path, dest_file_path)
        print(f"Moved {src_file_path} to {dest_file_path}")

    return jsonify({'message': 'Files for transport model replaced successfully'})
    


@app.route('/chatbot', methods=['POST'])
def success():
    query = request.form['searchtext']
    

    input_file = 'Ontology.ttl'
    json_file = 'Ontology.json'
    output_file = 'output.ttl'
    

    main(input_file,query,json_file,output_file)
    response = get_answer_chatbot(query)
    print(f"Bot: {response}")  

    # Return response as JSON
    return jsonify({'bot_response': response})
    
@app.route('/whatIf', methods=['GET'])
def send_baseline():
    return send_file(shutil.make_archive("baseline", 'zip', "./ScenarioFolder"), as_attachment=True)

@app.route('/api/impactAgent', methods=['POST'])
def get_impact_agent():
    data = request.json
    print("Received impacts:", data)
 
    # Set the base directory to store files
    base_directory = "C:\\ASC_New_1_10_2024\\frontend\\src\\views\\Main\\ImpactFiles"
    os.makedirs(base_directory, exist_ok=True)  # Ensure the base directory exists
 
    response_files = []
 
    # Define the elements to check in the incoming data
    elements = {
        "Quantity Produced": {
            "query": "At plant FC001, a total of 14 workers are scheduled to work across all equipments. However, the worker turnout for today is 13",
            "directory": "Quantity Produced",
            "function": quantity_triggerImpactAgent
        }
    }
 
    # Process each element if it's present in the incoming data
    for element, details in elements.items():
        if element in data:
            directory = os.path.join(base_directory, details["directory"])
            os.makedirs(directory, exist_ok=True)
            if 'function' in details:
                agent_response = details['function']()
            else:
                input_file = 'Ontology.ttl'
                json_file = 'Ontology.json'
                output_file = 'output.ttl'
                query = details["query"]
                main(input_file, query, json_file, output_file)
                agent_response = get_answer_impact(query)
 
            # Save the response in a JSON file
            file_path = os.path.join(directory, 'Impact.json')
            with open(file_path, 'w') as f:
                json.dump(agent_response, f)
            response_files.append(file_path)
 
    # Choose the response strategy: returning JSON object with paths to the generated files
    return jsonify({"files": response_files})

@app.route('/api/recommendationAgent', methods=['POST'])
def triggerRecommendationAgent():
    data = request.json
    print("Received impacts:", data)
 
    # Set the base directory to store files
    # base_directory = "/Users/larissa.ho/Desktop/Dell/autonomous-supply-chain/frontend/src/views/Main/ImpactFiles"
    base_directory = "C:\\ASC_New_1_10_2024\\frontend\\src\\views\\Main\\ImpactFiles"
    os.makedirs(base_directory, exist_ok=True)  # Ensure the base directory exists
 
    response_files = []
 
    # Define the elements to check in the incoming data
    elements = {
        "Quantity Produced": {
            "query": "At plant FC001, a total of 14 workers are scheduled to work across all equipments. However, the worker turnout for today is 13",
            "directory": "Quantity Produced",
            "function": quantity_RecommendationAgent
        }
    }
 
    # Process each element if it's present in the incoming data
    for element, details in elements.items():
        if element in data:
            directory = os.path.join(base_directory, details["directory"])
            os.makedirs(directory, exist_ok=True)
            if 'function' in details:
                agent_response = details['function']()
            else:
                input_file = 'Ontology.ttl'
                json_file = 'Ontology.json'
            # timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
                output_file = 'output.ttl'
                query = details["query"]
                main(input_file, query, json_file, output_file)
                agent_response = get_answer_recommendation(query)
 
            # Save the response in a JSON file
            file_path = os.path.join(directory, 'Recommendation.json')
            with open(file_path, 'w') as f:
                json.dump(agent_response, f)
            response_files.append(file_path)
 
    # Choose the response strategy: returning JSON object with paths to the generated files
    return jsonify({"files": response_files})

@app.route('/api/logistics',methods=['POST'])
def upload_logisticsfiles():
    print(request.json)
   
    # Ensure the folder exists, create if it does not
    os.makedirs(folder_path, exist_ok=True)

    if 'newInputParams' not in request.json:
        return jsonify({"error": "No new input parameters provided"}), 400
    
    new_input_params = request.json['newInputParams']

    # data = json.loads(new_input_params)

    # Extract sub-objects
    alternative_distribution_mode = new_input_params['alernativeDistributionMode']
    production_rerouting_mode = new_input_params['productionReroutingMode']
    stock_transfer_mode = new_input_params['stockTransferMode']

    # Create DataFrames
    df_alternative_distribution_mode = pd.DataFrame([alternative_distribution_mode])
    df_production_rerouting_mode = pd.DataFrame([production_rerouting_mode])
    df_stock_transfer_mode = pd.DataFrame([stock_transfer_mode])

    # Define the directory
    directory = 'scenarioPhase2'

    # Create the directory if it doesn't exist
    if not os.path.exists(directory):
        os.makedirs(directory)
    # Save to CSV files
    df_alternative_distribution_mode.to_csv(os.path.join(directory, 'AlternativeDistributionMode.csv'), index=False)
    df_production_rerouting_mode.to_csv(os.path.join(directory, 'ProductionReroutingMode.csv'), index=False)
    df_stock_transfer_mode.to_csv(os.path.join(directory, 'StockTransferMode.csv'), index=False)
 
    baseline_folder = 'baselinePhase2'
    scenario_folder = 'scenarioPhase2'
    run_model_test_folder = 'C:/temp/RunSimioModelBaselinePhase2/In'
    run_scenario_test_folder = 'C:/temp/RunSimioModelPhase2/In'
 
    # Copy files from baseline and scenario folders to respective destination folders
    copy_files(baseline_folder, run_model_test_folder)
    copy_files(scenario_folder, run_scenario_test_folder)

    spfx_file_path = 'C:/temp/RunSimioModelBaselinePhase2/success/ManufacturingPlantModel_v38_baseline.spfx'
    delete_file(spfx_file_path)
    spfx_file_path2 = 'C:/temp/RunSimioModelPhase2/Success/ManufacturingPlantModel_v38_scenario.spfx'
    delete_file(spfx_file_path2)

    path_to_exe1 = "C:\\ASC_New_1_10_2024\\RunSimioScheduler_baseline_phase2\\Source\\RunSimioSchedule2\\bin\\Release\\RunSimioModel.exe"
    path_to_exe2 = "C:\\ASC_New_1_10_2024\\RunSimioScheduler_scenario_phase2\\Source\\RunSimioSchedule2\\bin\\Release\\RunSimioModel.exe"
    try:
        subprocess.run([path_to_exe1], check=True)
        process1 = subprocess.Popen([path_to_exe1])
        process2 = subprocess.Popen([path_to_exe2])

        process1.communicate()  # Wait for process1 to finish
        process2.communicate()
        result1 = "C:\\temp\\RunSimioModelBaselinePhase2\\Processing\\SimioOutputs_Baseline_Exp_Experiment1_Scenario_Baseline_Rep_1.csv"

        # subprocess.run([path_to_exe2], check=True)
        
        result2 = "C:\\temp\\RunSimioModelPhase2\\Processing\\SimioOutputs_Exp_Experiment1_Scenario_Baseline_Rep_1.csv"

        # Create zip file of baseline and new output 
        zip_filename = 'transport_output_files.zip'
        zip_filepath = os.path.join('./RunSimioModelTest', zip_filename)
        with zipfile.ZipFile(zip_filepath, 'w') as zipf:
            zipf.write(result1, os.path.basename(result1))
            zipf.write(result2, os.path.basename(result2))
        
        # Send the ZIP file as the response
        return send_file(zip_filepath, as_attachment=True)

    except subprocess.CalledProcessError:
        return "An error occurred while trying to run the executable.", 500
    except FileNotFoundError:
        return "Executable not found.", 404
    
def calculateAverage(data):
    totalSum = 0
    totalCount = 0

    if 'yAxis' in data:
        if len(data['yAxis']) <= 3:
            for plant_data in data['yAxis'].values():
                totalSum += sum(plant_data)
                totalCount += len(plant_data)
        else:
            totalSum = sum(data['yAxis'])
            totalCount = len(data['yAxis'])
    else:
        totalSum = sum(data.values())
        totalCount = len(data)

    return round((totalSum / totalCount), 2)

@app.route('/api/kpis',methods=['GET'])
def getKpis():
    # Total Unit Order Volume
    unitOrderData = {
        "xAxis": [],
        "yAxis": {
            "plant1": [],
            "plant2": [],
            "plant3": []
        }
    }
    with open("./SampleKpiData/UnitOrderVolume.csv", mode='r', encoding='utf-8-sig') as file:
        csv_reader = csv.DictReader(file)
        for row in csv_reader:
            unitOrderData['yAxis']['plant1'].append(float(row['Plant 1 Unit Order Volume']))
            unitOrderData['yAxis']['plant2'].append(float(row['Plant 2 Unit Order Volume']))
            unitOrderData['yAxis']['plant3'].append(float(row['Plant 3 Unit Order Volume']))
            unitOrderData['xAxis'].append(row['Timestamp'])
    totalUnitOrder = {
        "kpi": "Total Unit Order Volume",
        "data": unitOrderData,
        "graph": "line",
        "selected": True,
        "average": calculateAverage(unitOrderData)
    }
    # Daily Labor Hours
    dailyLaborData = {
        "xAxis": [],
        "yAxis": {
            "plant1": [],
            "plant2": [],
            "plant3": []
        }
    }
    with open("./SampleKpiData/DailyLaborHours.csv", mode='r', encoding='utf-8-sig') as file:
        csv_reader = csv.DictReader(file)
        for row in csv_reader:
            dailyLaborData['yAxis']['plant1'].append(float(row['Plant 1 Daily Labor Hours']))
            dailyLaborData['yAxis']['plant2'].append(float(row['Plant 2 Daily Labor Hours']))
            dailyLaborData['yAxis']['plant3'].append(float(row['Plant 3 Daily Labor Hours']))
            dailyLaborData['xAxis'].append(row['Timestamp'])
    totalLaborHours = {
        "kpi": "Total Daily Labor Hours",
        "data": dailyLaborData,
        "graph": "bar",
        "selected": False,
        "average": calculateAverage(dailyLaborData)
    }
    # Cost per Unit Produced
    costPerUnitData = {
        "xAxis": [],
        "yAxis": []
    }
    with open("./SampleKpiData/CostPerUnitProduced.csv", mode='r', encoding='utf-8-sig') as file:
        csv_reader = csv.DictReader(file)
        for row in csv_reader:
            costPerUnitData['yAxis'].append(float(row['Cost ($)']))
            costPerUnitData['xAxis'].append(row['Date'] + " " + row['Time'])
    totalCostPerUnit = {
        "kpi": "Cost per Unit Produced",
        "data": costPerUnitData,
        "graph": "line",
        "selected": True,
        "average": calculateAverage(costPerUnitData)
    }
    # Equipment Utilization
    equipmentUtilization = {
        "xAxis": [],
        "yAxis": {
            "plant1": [],
            "plant2": [],
            "plant3": []
        }
    }
    with open("./SampleKpiData/EquipmentUtilization.csv", mode='r', encoding='utf-8-sig') as file:
        csv_reader = csv.DictReader(file)
        for row in csv_reader:
            equipmentUtilization['yAxis']['plant1'].append(float(row['Plant 1 Average Equipment Utilization']))
            equipmentUtilization['yAxis']['plant2'].append(float(row['Plant 2 Average Equipment Utilization']))
            equipmentUtilization['yAxis']['plant3'].append(float(row['Plant 3 Average Equipment Utilization']))
            equipmentUtilization['xAxis'].append(row['Date'] + " " + row['Time'])
    totalEquipmentUtilization = {
        "kpi": "Equipment Utilization",
        "data": equipmentUtilization,
        "graph": "bar",
        "selected": True,
        "average": calculateAverage(equipmentUtilization)
    }

    #### KPI Values from Simio Ouput ####
    # Replace ; with , and write to a new CSV file so it can be parsed correctly
    input_file = './SampleKpiData/KpiOutputs.csv'
    output_file = './SampleKpiData/output.csv'
    with open(input_file, 'r', newline='', encoding='utf-8') as infile:
        with open(output_file, 'w', newline='', encoding='utf-8') as outfile:
            reader = csv.reader(infile, delimiter=';')
            writer = csv.writer(outfile, delimiter=',')
        
            for row in reader:
                # Replace ; with ,
                modified_row = [col.replace(';', ',') for col in row]
                # Write to the output file
                writer.writerow(modified_row)
    # Parse csv of KPI values 
    kpiList = []
    with open("./SampleKpiData/output.csv", mode='r', encoding='utf-8-sig') as file:
        csv_reader = csv.DictReader(file)
        for row in csv_reader:
            kpiList.append(
                {
                    "metric": row['Metric'],
                    "value": row['Value']
                }
            )
    # Group KPIs based on metric
    supplierCycleTime = {
        "kpi": "Supplier Cycle Time",
        "data": {},
        "selected": False,
    }
    manufacturingCycleTime = {
        "kpi": "Manufacturing Cycle Time",
        "data": {},
        "selected": False
    }
    distributionCycleTime = {
        "kpi": "Distribution Cycle Time",
        "data": {},
        "selected": False
    }
    orderFulfillmentCycleTime = {
        "kpi": "Order Fulfillment Cycle Time",
        "data": {},
        "selected": False
    }
    fgProuced = {
        "kpi": "Total Finished Goods Produced",
        "data": {},
        "selected": False
    }
    workingHours = {
        "kpi": "Total Working Hours",
        "data": {},
        "selected": False
    }
    utilization = {
        "kpi": "Utilization",
        "data": {},
        "selected": False
    }
    laborCost = {
        "kpi": "Total Labor Cost",
        "data": {},
        "selected": False
    }
    rawMaterial = {
        "kpi": "Total Raw Material Cost",
        "data": {},
        "selected": False
    }
    capex = {
        "kpi": "Capex per Year",
        "data": {},
        "selected": False
    }
    rawMaterialsHoldingCost = {
        "kpi": "Raw Materials Inventory Holding Cost",
        "data": {},
        "selected": False
    }
    inventoryHoldingCost = {
        "kpi": "Inventory Holding Cost",
        "data": {},
        "selected": False
    }
    cncMachine = {
        "kpi": "CNC Machine Utilization",
        "data": {},
        "selected": False
    }
    motherboardUtilization = {
        "kpi": "Motherboard Inspection Utilization",
        "data": {},
        "selected": False
    }
    logisticsCycleTime = {
        "kpi": "Logistics Cycle Time",
        "data": {},
        "selected": False
    }
    transportCost = {
        "kpi": "Total Transport Cost",
        "data": {},
        "selected": False
    }
    for item in kpiList:
        metric = item['metric']
        value = float(item["value"].replace(",", "."))
        if 'Supplier Cycle Time' in metric:
            supplierCycleTime['data'][metric] = value
        elif 'Manufacturing Cycle Time' in metric:
            manufacturingCycleTime['data'][metric] = value
        elif 'Distribution Cycle Time' in metric:
            distributionCycleTime['data'][metric] = value
        elif 'Order Fulfillment Cycle Time' in metric:
            orderFulfillmentCycleTime['data'][metric] = value
        elif 'Total FG Produced' in metric:
            fgProuced['data'][metric] = value
        elif 'Total Working Hours' in metric:
            workingHours['data'][metric] = value
        elif 'Motherboard Inspection Utilisation' in metric:
            motherboardUtilization['data'][metric] = value
        elif 'CNC Machine Utilisation' in metric:
            cncMachine['data'][metric] = value
        elif 'Utilisation' in metric:
            utilization['data'][metric] = value
        elif 'Total Labor Cost' in metric:
            laborCost['data'][metric] = value
        elif 'Total Raw Material Cost' in metric: 
            rawMaterial['data'][metric] = value
        elif 'Capex' in metric:
            capex['data'][metric] = value
        elif 'Raw Materials Inventory Holding Cost' in metric:
            rawMaterialsHoldingCost['data'][metric] = value
        elif 'Inventory Holding Cost' in metric:
            inventoryHoldingCost['data'][metric] = value
        elif 'Logistics Cycle Time' in metric:
            logisticsCycleTime['data'][metric] = value
        elif 'Total Transport Cost' in metric:
            transportCost['data'][metric] = value
        
    # Calculate averages for each KPI
    supplierCycleTime['average'] = calculateAverage(supplierCycleTime['data'])
    manufacturingCycleTime['average'] = calculateAverage(manufacturingCycleTime['data'])
    distributionCycleTime['average'] = calculateAverage(distributionCycleTime['data'])
    orderFulfillmentCycleTime['average'] = calculateAverage(orderFulfillmentCycleTime['data'])
    fgProuced['average'] = calculateAverage(fgProuced['data'])
    workingHours['average'] = calculateAverage(workingHours['data'])
    utilization['average'] = calculateAverage(utilization['data'])
    laborCost['average'] = calculateAverage(laborCost['data'])
    rawMaterial['average'] = calculateAverage(rawMaterial['data'])
    capex['average'] = calculateAverage(capex['data'])
    rawMaterialsHoldingCost['average'] = calculateAverage(rawMaterialsHoldingCost['data'])
    inventoryHoldingCost['average'] = calculateAverage(inventoryHoldingCost['data'])
    cncMachine['average'] = calculateAverage(cncMachine['data'])
    motherboardUtilization['average'] = calculateAverage(motherboardUtilization['data'])
    logisticsCycleTime['average'] = calculateAverage(logisticsCycleTime['data'])
    transportCost['average'] = calculateAverage(transportCost['data'])

    # return allKpis
    return [totalUnitOrder, totalLaborHours, totalCostPerUnit, totalEquipmentUtilization, supplierCycleTime,
            manufacturingCycleTime, distributionCycleTime, orderFulfillmentCycleTime, fgProuced, workingHours, utilization, laborCost,
            rawMaterial, capex, rawMaterialsHoldingCost, inventoryHoldingCost, cncMachine, motherboardUtilization, logisticsCycleTime, transportCost]
if __name__ == '__main__':
    app.run(debug=True)