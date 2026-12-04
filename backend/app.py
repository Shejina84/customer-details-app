from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Sample in-memory data. Data resets when the backend container restarts.
customers = [
    {"id": 1, "name": "Asha Menon", "address": "Kozhikode, Kerala"},
    {"id": 2, "name": "Rahul Nair", "address": "Kannur, Kerala"}
]
next_id = 3

@app.get("/")
def home():
    return jsonify({"message": "Customer Details API is running"})

@app.get("/api/health")
def health():
    return jsonify({"status": "healthy"})

@app.get("/api/customers")
def get_customers():
    return jsonify(customers)

@app.post("/api/customers")
def add_customer():
    global next_id
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    address = str(data.get("address", "")).strip()

    if not name or not address:
        return jsonify({"error": "Both name and address are required."}), 400
    if len(name) > 100 or len(address) > 300:
        return jsonify({"error": "Name must be at most 100 characters and address at most 300 characters."}), 400

    customer = {"id": next_id, "name": name, "address": address}
    next_id += 1
    customers.append(customer)
    return jsonify(customer), 201

@app.delete("/api/customers/<int:customer_id>")
def delete_customer(customer_id):
    for index, customer in enumerate(customers):
        if customer["id"] == customer_id:
            del customers[index]
            return jsonify({"message": "Customer deleted successfully."})
    return jsonify({"error": "Customer not found."}), 404

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
