import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ImagePlus,
  Plus,
  X,
  Check,
} from "lucide-react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import Layout from "../components/Layout";
import API from "../api";

const roomTypes = [
  "Standard",
  "Deluxe",
  "Suite",
  "Executive",
  "Presidential",
];

export default function EditRoom() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    type: "Deluxe",
    description: "",
    price: "",
    capacity: "2",
    totalRooms: "1",
    beds: "1 King Bed",
    amenities: [],
    available: true,
  });

  const [existingImages, setExistingImages] =
    useState([]);

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const [amenityInput, setAmenityInput] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // ==========================
  // FETCH ROOM
  // ==========================

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await API.get(`/rooms/${id}`);

        const room = response.data;

        setForm({
          name: room.name || "",
          type: room.type || "Deluxe",
          description:
            room.description || "",
          price: room.price || "",
          capacity:
            room.capacity || "2",
          totalRooms:
            room.totalRooms || "1",
          beds:
            room.beds || "1 King Bed",
          amenities:
            Array.isArray(room.amenities)
              ? room.amenities
              : [],
          available:
            room.available !== false,
        });

        setExistingImages(
          room.images || []
        );
      } catch (err) {
        console.error(
          "Fetch room error:",
          err
        );

        setError(
          err.response?.data?.message ||
            "Failed to load room."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [id]);

  // ==========================
  // HANDLE INPUT
  // ==========================

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==========================
  // HANDLE IMAGES
  // ==========================

  const handleImages = (e) => {
    const files = Array.from(
      e.target.files || []
    );

    if (!files.length) return;

    if (files.length > 4) {
      setError(
        "You can upload a maximum of 4 photos."
      );
      return;
    }

    setError("");

    previews.forEach((url) =>
      URL.revokeObjectURL(url)
    );

    setImages(files);

    setPreviews(
      files.map((file) =>
        URL.createObjectURL(file)
      )
    );
  };

  // ==========================
  // REMOVE NEW IMAGE
  // ==========================

  const removeImage = (index) => {
    const newImages =
      images.filter(
        (_, i) => i !== index
      );

    const newPreviews =
      previews.filter(
        (_, i) => i !== index
      );

    setImages(newImages);
    setPreviews(newPreviews);
  };

  // ==========================
  // ADD AMENITY
  // ==========================

  const addAmenity = () => {
    const value =
      amenityInput.trim();

    if (!value) return;

    if (
      form.amenities.some(
        (item) =>
          item.toLowerCase() ===
          value.toLowerCase()
      )
    ) {
      setAmenityInput("");
      return;
    }

    setForm((previous) => ({
      ...previous,
      amenities: [
        ...previous.amenities,
        value,
      ],
    }));

    setAmenityInput("");
  };

  // ==========================
  // REMOVE AMENITY
  // ==========================

  const removeAmenity = (
    amenity
  ) => {
    setForm((previous) => ({
      ...previous,
      amenities:
        previous.amenities.filter(
          (item) =>
            item !== amenity
        ),
    }));
  };

  // ==========================
  // AMENITY ENTER
  // ==========================

  const handleAmenityKeyDown = (
    e
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addAmenity();
    }
  };

  // ==========================
  // SAVE CHANGES
  // ==========================

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.name.trim()
    ) {
      setError(
        "Room name is required."
      );
      return;
    }

    if (
      Number(form.price) < 0
    ) {
      setError(
        "Price cannot be negative."
      );
      return;
    }

    if (
      Number(form.capacity) < 1
    ) {
      setError(
        "Guests per room must be at least 1."
      );
      return;
    }

    if (
      Number(form.totalRooms) < 1
    ) {
      setError(
        "Number of rooms must be at least 1."
      );
      return;
    }

    try {
      setSaving(true);

      const formData =
        new FormData();

      formData.append(
        "name",
        form.name
      );

      formData.append(
        "type",
        form.type
      );

      formData.append(
        "description",
        form.description
      );

      formData.append(
        "price",
        form.price
      );

      formData.append(
        "capacity",
        form.capacity
      );

      formData.append(
        "totalRooms",
        form.totalRooms
      );

      formData.append(
        "beds",
        form.beds
      );

      formData.append(
        "amenities",
        JSON.stringify(
          form.amenities
        )
      );

      formData.append(
        "available",
        String(form.available)
      );

      // Only send images if
      // new images were selected.
      //
      // If no new images are selected,
      // backend keeps the existing images.

      images.forEach((image) => {
        formData.append(
          "images",
          image
        );
      });

      await API.put(
        `/rooms/${id}`,
        formData
      );

      setSuccess(
        "Room updated successfully."
      );

      setTimeout(() => {
        navigate("/admin");
      }, 1000);
    } catch (err) {
      console.error(
        "Update room error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to update room. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================
  // IMAGE URL
  // ==========================

  const getImageUrl = (image) => {
    if (!image) return "";

    if (
      image.startsWith("http")
    ) {
      return image;
    }

    return `https://lumiere-backend-f2nd.onrender.com${image}`;
  };

  // ==========================
  // LOADING
  // ==========================

  if (loading) {
    return (
      <Layout>
        <main className="admin-page">
          <section className="container">
            <div className="admin-empty">
              <p>
                Loading room...
              </p>
            </div>
          </section>
        </main>
      </Layout>
    );
  }

  // ==========================
  // PAGE
  // ==========================

  return (
    <Layout>
      <main className="admin-page add-room-page">

        {/* ==========================
            HEADER
        ========================== */}

        <section className="add-room-hero">

          <div className="container">

            <Link
              to="/admin"
              className="back-link"
            >
              <ArrowLeft size={16} />
              Back to dashboard
            </Link>

            <span className="eyebrow">
              ROOM MANAGEMENT
            </span>

            <h1>
              Edit{" "}
              <em>
                {form.name || "room"}.
              </em>
            </h1>

            <p>
              Update the details of
              this Lumière room.
            </p>

          </div>

        </section>

        {/* ==========================
            FORM
        ========================== */}

        <section className="container add-room-content">

          <form
            className="add-room-form"
            onSubmit={
              handleSubmit
            }
          >

            <div className="add-room-grid">

              {/* ==========================
                  ROOM INFORMATION
              ========================== */}

              <div className="form-card">

                <div className="form-card-head">

                  <span>
                    01
                  </span>

                  <div>

                    <h2>
                      Room information
                    </h2>

                    <p>
                      Update information
                      about this space.
                    </p>

                  </div>

                </div>

                {/* ROOM NAME */}

                <div className="form-field">

                  <label>
                    Room name
                  </label>

                  <input
                    name="name"
                    value={
                      form.name
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="e.g. Lumière Deluxe"
                    required
                  />

                </div>

                {/* TYPE + PRICE */}

                <div className="form-row">

                  <div className="form-field">

                    <label>
                      Room type
                    </label>

                    <select
                      name="type"
                      value={
                        form.type
                      }
                      onChange={
                        handleChange
                      }
                    >

                      {roomTypes.map(
                        (type) => (
                          <option
                            key={
                              type
                            }
                            value={
                              type
                            }
                          >
                            {type}
                          </option>
                        )
                      )}

                    </select>

                  </div>

                  <div className="form-field">

                    <label>
                      Price / night
                    </label>

                    <div className="input-prefix">

                      <span>
                        ₹
                      </span>

                      <input
                        type="number"
                        name="price"
                        value={
                          form.price
                        }
                        onChange={
                          handleChange
                        }
                        placeholder="8500"
                        min="0"
                        required
                      />

                    </div>

                  </div>

                </div>

                {/* DESCRIPTION */}

                <div className="form-field">

                  <label>
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={
                      form.description
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Describe the room..."
                    rows="6"
                    required
                  />

                </div>

              </div>

              {/* ==========================
                  ROOM DETAILS
              ========================== */}

              <div className="form-card">

                <div className="form-card-head">

                  <span>
                    02
                  </span>

                  <div>

                    <h2>
                      Room details
                    </h2>

                    <p>
                      Configure capacity
                      and room quantity.
                    </p>

                  </div>

                </div>

                {/* GUESTS + TOTAL ROOMS */}

                <div className="form-row">

                  <div className="form-field">

                    <label>
                      Guests per room
                    </label>

                    <input
                      type="number"
                      name="capacity"
                      value={
                        form.capacity
                      }
                      onChange={
                        handleChange
                      }
                      min="1"
                      max="20"
                      required
                    />

                  </div>

                  <div className="form-field">

                    <label>
                      Number of rooms
                    </label>

                    <input
                      type="number"
                      name="totalRooms"
                      value={
                        form.totalRooms
                      }
                      onChange={
                        handleChange
                      }
                      min="1"
                      max="1000"
                      required
                    />

                  </div>

                </div>

                {/* BEDS */}

                <div className="form-field">

                  <label>
                    Beds
                  </label>

                  <input
                    name="beds"
                    value={
                      form.beds
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="1 King Bed"
                    required
                  />

                </div>

                {/* AMENITIES */}

                <div className="form-field">

                  <label>
                    Amenities
                  </label>

                  <div className="amenity-input">

                    <input
                      value={
                        amenityInput
                      }
                      onChange={(
                        e
                      ) =>
                        setAmenityInput(
                          e.target
                            .value
                        )
                      }
                      onKeyDown={
                        handleAmenityKeyDown
                      }
                      placeholder="e.g. Wi-Fi"
                    />

                    <button
                      type="button"
                      onClick={
                        addAmenity
                      }
                    >
                      <Plus
                        size={18}
                      />
                    </button>

                  </div>

                  <div className="amenity-list">

                    {form.amenities.map(
                      (
                        amenity
                      ) => (

                        <span
                          key={
                            amenity
                          }
                          className="amenity-tag"
                        >

                          {amenity}

                          <button
                            type="button"
                            onClick={() =>
                              removeAmenity(
                                amenity
                              )
                            }
                          >
                            <X
                              size={13}
                            />
                          </button>

                        </span>

                      )
                    )}

                  </div>

                </div>

                {/* AVAILABILITY */}

                <label className="availability-toggle">

                  <input
                    type="checkbox"
                    checked={
                      form.available
                    }
                    onChange={(
                      e
                    ) =>
                      setForm(
                        (
                          previous
                        ) => ({
                          ...previous,
                          available:
                            e.target
                              .checked,
                        })
                      )
                    }
                  />

                  <span>

                    <strong>
                      Room available
                    </strong>

                    <small>
                      Guests can book
                      this room.
                    </small>

                  </span>

                </label>

              </div>

            </div>

            {/* ==========================
                ROOM PHOTOS
            ========================== */}

            <div className="form-card image-card">

              <div className="form-card-head">

                <span>
                  03
                </span>

                <div>

                  <h2>
                    Room photography
                  </h2>

                  <p>
                    Existing photos are
                    shown below. Select
                    new photos to replace
                    them.
                  </p>

                </div>

              </div>

              {/* EXISTING IMAGES */}

              {existingImages.length >
                0 &&
                images.length ===
                  0 && (

                  <div className="image-preview-grid">

                    {existingImages.map(
                      (
                        image,
                        index
                      ) => (

                        <div
                          className="image-preview-item"
                          key={
                            image
                          }
                        >

                          <img
                            src={getImageUrl(
                              image
                            )}
                            alt={`Room ${
                              index +
                              1
                            }`}
                          />

                          <span>
                            Photo{" "}
                            {index +
                              1}
                          </span>

                        </div>

                      )
                    )}

                  </div>

                )}

              {/* NEW IMAGE PREVIEWS */}

              {images.length >
                0 && (

                <div className="image-preview-grid">

                  {previews.map(
                    (
                      preview,
                      index
                    ) => (

                      <div
                        className="image-preview-item"
                        key={
                          preview
                        }
                      >

                        <img
                          src={
                            preview
                          }
                          alt={`New room ${
                            index +
                            1
                          }`}
                        />

                        <span>
                          New photo{" "}
                          {index +
                            1}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            removeImage(
                              index
                            )
                          }
                        >
                          <X
                            size={17}
                          />
                        </button>

                      </div>

                    )
                  )}

                </div>

              )}

              {/* UPLOAD */}

              <label
                className="image-upload"
                htmlFor="room-images"
              >

                <ImagePlus
                  size={28}
                />

                <strong>
                  {images.length >
                  0
                    ? "Choose different photos"
                    : "Replace room photos"}
                </strong>

                <span>
                  Select up to 4 JPG,
                  PNG or WEBP images
                </span>

                <input
                  id="room-images"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={
                    handleImages
                  }
                />

              </label>

            </div>

            {/* ==========================
                MESSAGES
            ========================== */}

            {error && (
              <div className="form-message error">
                {error}
              </div>
            )}

            {success && (
              <div className="form-message success">

                <Check
                  size={17}
                />

                {success}

              </div>
            )}

            {/* ==========================
                SUBMIT
            ========================== */}

            <div className="form-submit">

              <Link
                to="/admin"
                className="cancel-btn"
              >
                Cancel
              </Link>

              <button
                className="btn btn-dark"
                type="submit"
                disabled={
                  saving
                }
              >

                {saving
                  ? "Saving changes..."
                  : "Save changes"}

                {!saving && (
                  <Check
                    size={18}
                  />
                )}

              </button>

            </div>

          </form>

        </section>

      </main>
    </Layout>
  );
}