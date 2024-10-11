import os
import shutil

def move_file(src_folder,dest_folder):
   
    if not os.path.exists(dest_folder):
        os.makedirs(dest_folder)

    for filename in os.listdir(src_folder):
        if filename.endswith('.csv'):
            src_file_path = os.path.join(src_folder,filename)
            dest_file_path = os.path.join(dest_folder,filename)

            if os.path.exists(dest_file_path):
                os.remove(dest_file_path)
                print(f"Removed existing file: {dest_file_path}")
            
            # Move the file
            shutil.move(src_file_path, dest_file_path)
            print(f"Moved {src_file_path} to {dest_file_path}")