import { useState } from "react";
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

export default function AddRoom() {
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

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const [amenityInput, setAmenityInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

    if (files.length < 3) {
      setError(
        "Please select at least 3 photos."
      );
      return;
    }

    if (files.length > 4) {
      setError(
        "You can upload a maximum of 4 photos."
      );
      return;
    }

    setError("");

    setImages(files);

    setPreviews(
      files.map((file) =>
        URL.createObjectURL(file)
      )
    );
  };

  // ==========================
  // REMOVE IMAGE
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

    if (newImages.length === 0) {
      const input =
        document.getElementById(
          "room-images"
        );

      if (input) {
        input.value = "";
      }
    }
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
  // SUBMIT
  // ==========================

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // PHOTO VALIDATION

    if (images.length < 3) {
      setError(
        "Please select at least 3 room photos."
      );
      return;
    }

    if (images.length > 4) {
      setError(
        "You can upload a maximum of 4 photos."
      );
      return;
    }

    // ROOM COUNT VALIDATION

    if (
      Number(form.totalRooms) < 1
    ) {
      setError(
        "Number of rooms must be at least 1."
      );
      return;
    }

    try {
      setLoading(true);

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
        form.available
      );

      // ADD ALL PHOTOS

      images.forEach((image) => {
        formData.append(
          "images",
          image
        );
      });

      // SEND TO BACKEND

      await API.post(
        "/rooms",
        formData
      );

      setSuccess(
        "Room added successfully."
      );

      setTimeout(() => {
        navigate("/admin");
      }, 1000);

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data
          ?.message ||
          "Failed to add room. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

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
              Add a{" "}
              <em>
                new room.
              </em>
            </h1>

            <p>
              Create a beautiful new
              space for the Lumière
              collection.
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
                      Tell guests about
                      this space.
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
                    placeholder="Describe the room, its atmosphere and what makes it special..."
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
                    Upload 3–4 photos
                    of this room.
                  </p>

                </div>

              </div>

              {previews.length ===
              0 ? (

                <label
                  className="image-upload"
                  htmlFor="room-images"
                >

                  <ImagePlus
                    size={32}
                  />

                  <strong>
                    Upload room photos
                  </strong>

                  <span>
                    Select 3–4 JPG,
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

              ) : (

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

                  {images.length <
                    4 && (

                    <label
                      className="add-more-image"
                      htmlFor="room-images"
                    >

                      <Plus
                        size={25}
                      />

                      <span>
                        Add another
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

                  )}

                </div>

              )}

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
                  loading
                }
              >

                {loading
                  ? "Adding room..."
                  : "Add room"}

                {!loading && (
                  <Plus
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