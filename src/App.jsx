import React, { useState, useEffect, useRef } from 'react';
import './styles.css';

// --- UTILS & CALCULATIONS ---
const GROWTH_FACTORS = {
  Oak: 5.0,
  Pine: 4.0,
  Maple: 4.5,
  Banyan: 3.5,
  Mango: 4.2,
  Neem: 3.8,
};

const calculateTreeAge = (circumferenceCm, species) => {
  const factor = GROWTH_FACTORS[species] || 4.0;
  // Age = Circumference (in inches) / Growth Factor (approximate logic)
  // 1 inch = 2.54 cm
  const inches = circumferenceCm / 2.54;
  return Math.round(inches * factor);
};

const calculateClimateImpact = (age) => {
  // Approx 22kg CO2 per year absorbed
  const co2Absorbed = age * 22;
  return {
    co2: co2Absorbed,
    lossImpact: age > 50 ? 'Critical' : age > 20 ? 'High' : 'Moderate',
  };
};

// --- MOCK INITIAL DATA ---
const INITIAL_TREES = [
  {
    id: 1,
    species: 'Banyan',
    circumference: 350,
    age: 480,
    lat: 28.6139,
    lng: 77.209,
    co2: 10560,
    impact: 'Critical',
    habitat: 'Birds, Monkeys, Insects',
    date: '2023-10-12',
    photo: null,
  },
  {
    id: 2,
    species: 'Neem',
    circumference: 120,
    age: 180,
    lat: 28.62,
    lng: 77.21,
    co2: 3960,
    impact: 'High',
    habitat: 'Insects, Small birds',
    date: '2023-09-05',
    photo: null,
  },
  {
    id: 3,
    species: 'Mango',
    circumference: 80,
    age: 130,
    lat: 28.615,
    lng: 77.215,
    co2: 2860,
    impact: 'High',
    habitat: 'Fruit Bats, Parrots',
    date: '2023-11-20',
    photo: null,
  },
];

// --- ICONS (Lucide via window.lucide) ---
const Icon = ({ name, size = 24, className = '' }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && window.lucide) {
      window.lucide.createIcons({
        icons: { [name]: window.lucide.icons[name] },
        nameAttr: 'data-lucide',
        attrs: { class: className, width: size, height: size },
      });
    }
  }, [name, className, size]);
  return <i ref={ref} data-lucide={name}></i>;
};

// 1. Navigation Bar
const Navbar = ({ currentView, setView }) => {
  return (
    <header className="navbar">
      <div
        className="logo-container"
        onClick={() => setView('home')}
        style={{ cursor: 'pointer' }}
      >
        <Icon name="Trees" size={32} className="text-primary" />
        <h1>Tree Guardian</h1>
      </div>
      <nav className="nav-links">
        <button
          className={`nav-item ${currentView === 'home' ? 'active' : ''}`}
          onClick={() => setView('home')}
        >
          <Icon name="Home" size={20} />
          <span>Home</span>
        </button>
        <button
          className={`nav-item ${currentView === 'add' ? 'active' : ''}`}
          onClick={() => setView('add')}
        >
          <Icon name="MapPin" size={20} />
          <span>Map a Tree</span>
        </button>
        <button
          className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setView('dashboard')}
        >
          <Icon name="LayoutDashboard" size={20} />
          <span>Dashboard view</span>
        </button>
        <button
          className={`nav-item ${currentView === 'about' ? 'active' : ''}`}
          onClick={() => setView('about')}
        >
          <Icon name="Info" size={20} />
          <span>Impact & Examples</span>
        </button>
      </nav>
    </header>
  );
};

// Landing Page (Home)
const Home = ({ setView }) => {
  return (
    <div className="animate-in hero-section">
      <div className="hero-content">
        <h1>Welcome to Tree Guardian</h1>
        <p className="subtitle">
          An initiative to create awareness of unlawful tree felling and
          environmental impact by empowering citizens to document the climatic
          significance of trees.
        </p>
      </div>
      <div className="hero-image-wrapper">
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=2000&q=80"
          alt="Person holding a sapling, saving a tree"
        />
      </div>

      <div
        style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          marginBottom: '3rem',
          flexWrap: 'wrap',
        }}
      >
        <button className="btn btn-primary" onClick={() => setView('add')}>
          <Icon name="MapPin" size={20} /> Map a Tree
        </button>
        <button className="btn btn-outline" onClick={() => setView('about')}>
          <Icon name="Info" size={20} /> View Real Life Impact
        </button>
      </div>
    </div>
  );
};

// About Impact & Examples View
const About = () => {
  return (
    <div
      className="animate-in max-w-4xl"
      style={{
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      }}
    >
      <div className="glass-panel">
        <h2
          className="mb-4"
          style={{ color: 'var(--color-primary-dark)' }}
        >
          The Impact of Trees & Real Life Examples
        </h2>

        <div className="mb-6">
          <h3 className="mb-2">Why Every Tree Matters</h3>
          <p className="mb-4">
            Trees are the planet&apos;s primary mechanism for sequestering
            carbon, providing critical habitats for biodiversity, and
            mitigating the urban heat island effect. A single mature tree can
            absorb over 22kg of CO₂ per year, acting as a natural air purifier
            for our communities.
          </p>
          <p>
            Unfortunately, urban development often prioritizes rapid
            infrastructure over these natural guardians, leading to
            catastrophic long-term climatic impacts on local micro-climates.
          </p>
        </div>
      </div>

      <div
        className="glass-panel"
        style={{
          borderLeft: '4px solid var(--color-danger)',
          background: 'rgba(239, 68, 68, 0.05)',
        }}
      >
        <h3
          className="mb-4 flex-between"
          style={{ color: 'var(--color-danger)' }}
        >
          <span>Real World Crisis: Tapovan, Nashik</span>
          <span className="badge danger">Urgent</span>
        </h3>
        <p className="mb-4">
          <strong>The Sadhugram Development Issue:</strong> In Nashik,
          specifically in the Tapovan area, an estimated{' '}
          <strong>1,800 fully-grown trees</strong> are slated to be mercilessly
          cut down.
        </p>
        <p className="mb-4">
          This massive ecological destruction is being driven by the proposed
          development of &apos;Sadhugram&apos;—a temporary setup designed to
          host ascetics for the upcoming Kumbhmela. While the event is
          culturally significant, the permanent environmental damage to Nashik&apos;s
          green cover and local biodiversity is profound.
        </p>
        <p>
          Initiatives like <strong>Tree Guardian</strong> empower citizens to
          document and prove the age, species, and climatic impact of these
          trees, creating undeniable data to advocate for their protection and
          push for sustainable alternatives.
        </p>
      </div>
    </div>
  );
};

// 2. Map Component
const MapComponent = ({ trees }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize Map
    if (!mapInstance.current) {
      // L is provided globally by Leaflet script in index.html
      // eslint-disable-next-line no-undef
      mapInstance.current = L.map(mapRef.current).setView(
        [28.6139, 77.209],
        13,
      );
      // eslint-disable-next-line no-undef
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
        {
          attribution: '&copy; OpenStreetMap &copy; CARTO',
        },
      ).addTo(mapInstance.current);
    }

    // Clear old markers
    markersRef.current.forEach((m) => mapInstance.current.removeLayer(m));
    markersRef.current = [];

    // Add new markers
    // eslint-disable-next-line no-undef
    const customIcon = L.divIcon({
      className: 'custom-tree-marker',
      html: `<div class="marker-pin"></div>`,
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -35],
    });

    trees.forEach((tree) => {
      if (tree.lat && tree.lng) {
        const popupContent = `
          <div class="tree-popup">
            <h3>${tree.species} Tree</h3>
            <div class="detail-row"><span class="label">Age:</span> <span class="value">${tree.age} yrs</span></div>
            <div class="detail-row"><span class="label">CO₂ Absorbed:</span> <span class="value">${tree.co2.toLocaleString()} kg</span></div>
            <div class="detail-row"><span class="label">Loss Impact:</span> <span class="badge ${tree.impact === 'Critical' ? 'danger' : ''}">${tree.impact}</span></div>
            <div class="detail-row mt-2"><span class="label">Habitat:</span> <span class="value">${tree.habitat}</span></div>
          </div>
        `;
        // eslint-disable-next-line no-undef
        const marker = L.marker([tree.lat, tree.lng], { icon: customIcon }).bindPopup(
          popupContent,
        );
        marker.addTo(mapInstance.current);
        markersRef.current.push(marker);
      }
    });

    // Auto fit bounds if trees exist
    if (trees.length > 0 && mapInstance.current) {
      // eslint-disable-next-line no-undef
      const group = new L.featureGroup(markersRef.current);
      if (group.getBounds().isValid()) {
        mapInstance.current.fitBounds(group.getBounds(), { padding: [50, 50] });
      }
    }
  }, [trees]);

  return <div ref={mapRef} className="map-container"></div>;
};

// 3. Dashboard View
const Dashboard = ({ trees }) => {
  const totalCo2 = trees.reduce((acc, curr) => acc + curr.co2, 0);
  const criticalTrees = trees.filter((t) => t.impact === 'Critical').length;

  return (
    <div className="animate-in">
      <h2 className="mb-2" style={{ fontSize: '2rem' }}>
        Overview Dashboard
      </h2>
      <p className="mb-6">
        Monitor evaluated trees and their climatic significance in your region.
      </p>

      <div className="overview-grid">
        <div className="glass-panel stat-card">
          <div className="stat-header">
            <span>Total Evaluated</span>
            <Icon name="Trees" size={24} className="text-primary" />
          </div>
          <div className="stat-value">{trees.length}</div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-header">
            <span>CO₂ Absorbed (kg)</span>
            <Icon name="Cloud" size={24} className="text-primary" />
          </div>
          <div className="stat-value">{totalCo2.toLocaleString()}</div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-header">
            <span>Critical Habitats</span>
            <Icon
              name="AlertTriangle"
              size={24}
              style={{ color: 'var(--color-danger)' }}
            />
          </div>
          <div className="stat-value">{criticalTrees}</div>
        </div>
      </div>

      <div className="glass-panel">
        <h3 className="mb-4">Geospatial Distribution</h3>
        <MapComponent trees={trees} />
      </div>
    </div>
  );
};

// 4. Add Tree Form
const AddTree = ({ onAddTree }) => {
  const [formData, setFormData] = useState({
    species: 'Oak',
    circumference: '',
    habitat: '',
    notes: '',
  });
  const [location, setLocation] = useState(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [photo, setPhoto] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);

  // Handle Location
  const getLocation = (e) => {
    e.preventDefault();
    setIsGettingLocation(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setIsGettingLocation(false);
        },
        (error) => {
          // eslint-disable-next-line no-alert
          alert('Error getting location: ' + error.message);
          setIsGettingLocation(false);
        },
      );
    } else {
      // eslint-disable-next-line no-alert
      alert('Geolocation is not supported by this browser.');
      setIsGettingLocation(false);
    }
  };

  // Handle Camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert('Error accessing camera: ' + err.message);
    }
  };

  const takePhoto = (e) => {
    e.preventDefault();
    if (!cameraActive) {
      startCamera();
      return;
    }

    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      const photoData = canvas.toDataURL('image/jpeg');
      setPhoto(photoData);

      // Stop camera
      const tracks = video.srcObject.getTracks();
      tracks.forEach((track) => track.stop());
      setCameraActive(false);
    }
  };

  const retakePhoto = (e) => {
    e.preventDefault();
    setPhoto(null);
    startCamera();
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.circumference || !location) {
      // eslint-disable-next-line no-alert
      alert('Please provide circumference and capture location.');
      return;
    }

    const age = calculateTreeAge(formData.circumference, formData.species);
    const impactValues = calculateClimateImpact(age);

    const newTree = {
      id: Date.now(),
      ...formData,
      circumference: parseFloat(formData.circumference),
      lat: location.lat,
      lng: location.lng,
      age,
      co2: impactValues.co2,
      impact: impactValues.lossImpact,
      date: new Date().toISOString().split('T')[0],
      photo,
    };

    onAddTree(newTree);
    // eslint-disable-next-line no-alert
    alert('Tree successfully evaluated and added to network!');
  };

  return (
    <div className="glass-panel max-w-4xl animate-in">
      <h2 className="mb-2" style={{ fontSize: '2rem' }}>
        Evaluate New Tree
      </h2>
      <p className="mb-8">
        Record details to calculate age, climatic impact, and protect against
        unlawful felling.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid mb-8">
          {/* Left Column Data inputs */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            <div className="form-group">
              <label>Tree Species</label>
              <select
                value={formData.species}
                onChange={(e) =>
                  setFormData({ ...formData, species: e.target.value })
                }
              >
                {Object.keys(GROWTH_FACTORS).map((sp) => (
                  <option key={sp} value={sp}>
                    {sp}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>
                Circumference (cm){' '}
                <span
                  style={{
                    fontWeight: 400,
                    color: 'var(--color-text-muted)',
                  }}
                >
                  (measured at 1.4m height)
                </span>
              </label>
              <input
                type="number"
                placeholder="e.g. 150"
                value={formData.circumference}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    circumference: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Observed Habitat Dependencies</label>
              <input
                type="text"
                placeholder="e.g. Nests, specific insects, epiphytes"
                value={formData.habitat}
                onChange={(e) =>
                  setFormData({ ...formData, habitat: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Precise Location Data</label>
              {location ? (
                <div
                  className="glass-panel"
                  style={{
                    padding: '1rem',
                    background: 'rgba(16,185,129,0.05)',
                  }}
                >
                  <div className="flex-between mb-2">
                    <span className="badge">GPS Acquired</span>
                    <Icon
                      name="CheckCircle"
                      size={20}
                      className="text-primary"
                    />
                  </div>
                  <p
                    style={{
                      fontFamily: 'monospace',
                      fontSize: '0.9rem',
                    }}
                  >
                    {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                  </p>
                </div>
              ) : (
                <button
                  className="btn btn-outline"
                  onClick={getLocation}
                  disabled={isGettingLocation}
                >
                  <Icon name="MapPin" size={18} />
                  {isGettingLocation ? 'Acquiring Signal...' : 'Capture GPS Coordinates'}
                </button>
              )}
            </div>
          </div>

          {/* Right Column Camera */}
          <div>
            <div className="form-group">
              <label>Photographic Evidence</label>
              {!photo ? (
                <div className="photo-capture-area" onClick={takePhoto}>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    style={{ display: cameraActive ? 'block' : 'none' }}
                  ></video>
                  {!cameraActive && (
                    <div className="text-center">
                      <Icon
                        name="Camera"
                        size={48}
                        className="text-primary mb-2"
                      />
                      <p>Click to open camera</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="photo-capture-area">
                  <img
                    src={photo}
                    alt="Captured Tree"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              )}
              <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>

              {cameraActive && !photo && (
                <button
                  className="btn btn-primary mt-4 w-100"
                  style={{ width: '100%' }}
                  onClick={takePhoto}
                >
                  <Icon name="Camera" size={18} /> Snap Photo
                </button>
              )}
              {photo && (
                <button
                  className="btn btn-outline mt-4 w-100"
                  style={{ width: '100%' }}
                  onClick={retakePhoto}
                >
                  <Icon name="RefreshCw" size={18} /> Retake
                </button>
              )}
            </div>

            <div className="form-group mt-6">
              <label>Live Calibrations (Preview)</label>
              <div
                className="glass-panel"
                style={{ padding: '1rem', background: '#f8fafc' }}
              >
                <div className="flex-between mb-2">
                  <span>Estimated Age:</span>
                  <strong>
                    {formData.circumference
                      ? `${calculateTreeAge(
                          formData.circumference,
                          formData.species,
                        )} yrs`
                      : '--'}
                  </strong>
                </div>
                <div className="flex-between">
                  <span>Loss Impact:</span>
                  <strong>
                    {formData.circumference
                      ? calculateClimateImpact(
                          calculateTreeAge(
                            formData.circumference,
                            formData.species,
                          ),
                        ).lossImpact
                      : '--'}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr
          className="mb-6"
          style={{ border: 'none', borderTop: '1px solid var(--color-border)' }}
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-primary">
            <Icon name="Save" size={20} />
            Commit Evidential Record
          </button>
        </div>
      </form>
    </div>
  );
};

// 5. Main App Container
const App = () => {
  const [currentView, setCurrentView] = useState('home');
  const [trees, setTrees] = useState(INITIAL_TREES);

  const handleAddTree = (newTree) => {
    setTrees([...trees, newTree]);
    setCurrentView('dashboard');
  };

  return (
    <div className="app-container">
      <Navbar currentView={currentView} setView={setCurrentView} />
      <main className="main-content">
        {currentView === 'home' && <Home setView={setCurrentView} />}
        {currentView === 'dashboard' && <Dashboard trees={trees} />}
        {currentView === 'add' && <AddTree onAddTree={handleAddTree} />}
        {currentView === 'about' && <About />}
      </main>
    </div>
  );
};

export default App;

