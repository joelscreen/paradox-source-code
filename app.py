from flask import Flask, render_template, jsonify
from supabase import Client, create_client

supabase: Client = create_client("https://psvtyyzcwvmyzxqtudln.supabase.co", "sb_publishable_tNvsGfCQuw_LK530uCaPfw_jKca-fum")

app = Flask(__name__)

@app.route('/')
def main():
    return render_template('index.html')

@app.route('/delete')
def delete():
    response = supabase.table("status").update({"deleted": True}).eq("id", 1).execute()

    return jsonify(True)

@app.route('/is-deleted')
def is_deleted():
    response = supabase.table("status").select("deleted").eq("id", 1).execute()

    return jsonify(response.data)

if __name__ == "__main__":
    app.run(debug=True, port=5000, host="0.0.0.0")
