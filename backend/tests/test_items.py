def test_create_item(client):
    """Test creating an item"""
    response = client.post(
        "/api/items/",
        json={"title": "Test Item", "description": "Test Description", "is_active": True},
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test Item"
    assert data["description"] == "Test Description"
    assert "id" in data


def test_get_items(client):
    """Test getting all items"""
    # Create a test item first
    client.post(
        "/api/items/",
        json={"title": "Test Item", "description": "Test Description"},
    )

    response = client.get("/api/items/")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0


def test_get_item(client):
    """Test getting a specific item"""
    # Create a test item first
    create_response = client.post(
        "/api/items/",
        json={"title": "Test Item", "description": "Test Description"},
    )
    item_id = create_response.json()["id"]

    response = client.get(f"/api/items/{item_id}")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == item_id
    assert data["title"] == "Test Item"


def test_get_item_not_found(client):
    """Test getting a non-existent item"""
    response = client.get("/api/items/9999")
    assert response.status_code == 404


def test_update_item(client):
    """Test updating an item"""
    # Create a test item first
    create_response = client.post(
        "/api/items/",
        json={"title": "Test Item", "description": "Test Description"},
    )
    item_id = create_response.json()["id"]

    # Update the item
    response = client.put(
        f"/api/items/{item_id}",
        json={"title": "Updated Item"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Updated Item"
    assert data["description"] == "Test Description"  # Should remain unchanged


def test_delete_item(client):
    """Test deleting an item"""
    # Create a test item first
    create_response = client.post(
        "/api/items/",
        json={"title": "Test Item", "description": "Test Description"},
    )
    item_id = create_response.json()["id"]

    # Delete the item
    response = client.delete(f"/api/items/{item_id}")
    assert response.status_code == 204

    # Verify item is deleted
    get_response = client.get(f"/api/items/{item_id}")
    assert get_response.status_code == 404
