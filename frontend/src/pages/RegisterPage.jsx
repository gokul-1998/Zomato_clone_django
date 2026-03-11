import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaBuilding,
  FaFileInvoice,
  FaMotorcycle,
  FaIdCard,
  FaUserPlus,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const ROLES = [
  { value: 'customer', label: 'Customer' },
  { value: 'vendor', label: 'Vendor' },
  { value: 'delivery_partner', label: 'Delivery Partner' },
  { value: 'admin', label: 'Admin' },
];

const VEHICLE_TYPES = [
  { value: 'bicycle', label: 'Bicycle' },
  { value: 'motorcycle', label: 'Motorcycle' },
  { value: 'scooter', label: 'Scooter' },
  { value: 'car', label: 'Car' },
];

const ROLE_DASHBOARDS = {
  customer: '/customer/dashboard',
  vendor: '/vendor/dashboard',
  delivery_partner: '/delivery/dashboard',
  admin: '/admin/dashboard',
};

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #fff5f5 0%, #ffe0e3 100%)',
    padding: '20px',
  },
  card: {
    background: '#fff',
    borderRadius: '16px',
    boxShadow: '0 10px 40px rgba(226, 55, 68, 0.12)',
    padding: '40px',
    width: '100%',
    maxWidth: '520px',
  },
  logo: {
    textAlign: 'center',
    marginBottom: '8px',
  },
  logoText: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#E23744',
    letterSpacing: '-0.5px',
    margin: 0,
  },
  subtitle: {
    textAlign: 'center',
    color: '#696969',
    fontSize: '14px',
    marginBottom: '28px',
    marginTop: '4px',
  },
  row: {
    display: 'flex',
    gap: '12px',
  },
  inputGroup: {
    position: 'relative',
    marginBottom: '16px',
    flex: 1,
  },
  inputIcon: {
    position: 'absolute',
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#9e9e9e',
    fontSize: '15px',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '13px 14px 13px 40px',
    border: '1.5px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
    background: '#fafafa',
  },
  select: {
    width: '100%',
    padding: '13px 14px 13px 40px',
    border: '1.5px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
    background: '#fafafa',
    appearance: 'none',
    cursor: 'pointer',
  },
  sectionLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#E23744',
    marginBottom: '12px',
    marginTop: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  button: {
    width: '100%',
    padding: '14px',
    background: '#E23744',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'background 0.2s, transform 0.1s',
    marginTop: '8px',
  },
  buttonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
  footer: {
    textAlign: 'center',
    marginTop: '24px',
    fontSize: '14px',
    color: '#696969',
  },
  link: {
    color: '#E23744',
    fontWeight: '600',
    textDecoration: 'none',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    margin: '20px 0',
    color: '#bdbdbd',
    fontSize: '13px',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background: '#e0e0e0',
  },
};

const INITIAL_FORM = {
  username: '',
  email: '',
  password: '',
  password2: '',
  first_name: '',
  last_name: '',
  phone: '',
  role: 'customer',
  company_name: '',
  gst_number: '',
  vehicle_type: 'motorcycle',
  vehicle_number: '',
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const { user, register, loading } = useAuth();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      const dest = ROLE_DASHBOARDS[user.role] || '/';
      navigate(dest, { replace: true });
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { username, email, password, password2, role } = formData;

    if (!username.trim() || !email.trim() || !password || !password2) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (password !== password2) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }

    // Build payload matching the backend RegisterSerializer
    const payload = {
      username: username.trim(),
      email: email.trim(),
      password,
      password2,
      first_name: formData.first_name.trim(),
      last_name: formData.last_name.trim(),
      phone: formData.phone.trim(),
      role,
    };

    if (role === 'vendor') {
      payload.vendor_profile = {
        company_name: formData.company_name.trim(),
        gst_number: formData.gst_number.trim(),
      };
    } else if (role === 'delivery_partner') {
      payload.delivery_partner_profile = {
        vehicle_type: formData.vehicle_type,
        vehicle_number: formData.vehicle_number.trim(),
      };
    }

    setSubmitting(true);
    try {
      const registeredUser = await register(payload);
      toast.success('Account created successfully!');
      const dest = ROLE_DASHBOARDS[registeredUser?.role || role] || '/';
      navigate(dest, { replace: true });
    } catch (err) {
      const data = err?.response?.data;
      if (data && typeof data === 'object') {
        const firstKey = Object.keys(data)[0];
        const firstError = Array.isArray(data[firstKey])
          ? data[firstKey][0]
          : data[firstKey];
        toast.error(`${firstKey}: ${firstError}`);
      } else {
        toast.error(err?.message || 'Registration failed. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.wrapper}>
        <div style={{ textAlign: 'center', color: '#E23744' }}>
          <div style={{ fontSize: '18px', fontWeight: '600' }}>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.logo}>
          <h1 style={styles.logoText}>zomato</h1>
        </div>
        <p style={styles.subtitle}>Create your account</p>

        <form onSubmit={handleSubmit}>
          {/* Name row */}
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <FaUser style={styles.inputIcon} />
              <input
                style={styles.input}
                type="text"
                name="first_name"
                placeholder="First name"
                value={formData.first_name}
                onChange={handleChange}
              />
            </div>
            <div style={styles.inputGroup}>
              <FaUser style={styles.inputIcon} />
              <input
                style={styles.input}
                type="text"
                name="last_name"
                placeholder="Last name"
                value={formData.last_name}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Username */}
          <div style={styles.inputGroup}>
            <FaUser style={styles.inputIcon} />
            <input
              style={styles.input}
              type="text"
              name="username"
              placeholder="Username *"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
            />
          </div>

          {/* Email */}
          <div style={styles.inputGroup}>
            <FaEnvelope style={styles.inputIcon} />
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Email address *"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          {/* Phone */}
          <div style={styles.inputGroup}>
            <FaPhone style={styles.inputIcon} />
            <input
              style={styles.input}
              type="tel"
              name="phone"
              placeholder="Phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          {/* Password row */}
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <FaLock style={styles.inputIcon} />
              <input
                style={styles.input}
                type="password"
                name="password"
                placeholder="Password *"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
              />
            </div>
            <div style={styles.inputGroup}>
              <FaLock style={styles.inputIcon} />
              <input
                style={styles.input}
                type="password"
                name="password2"
                placeholder="Confirm password *"
                value={formData.password2}
                onChange={handleChange}
                autoComplete="new-password"
              />
            </div>
          </div>

          {/* Role */}
          <div style={styles.inputGroup}>
            <FaIdCard style={styles.inputIcon} />
            <select
              style={styles.select}
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Vendor fields */}
          {formData.role === 'vendor' && (
            <>
              <div style={styles.sectionLabel}>Vendor Details</div>
              <div style={styles.inputGroup}>
                <FaBuilding style={styles.inputIcon} />
                <input
                  style={styles.input}
                  type="text"
                  name="company_name"
                  placeholder="Company / Restaurant name"
                  value={formData.company_name}
                  onChange={handleChange}
                />
              </div>
              <div style={styles.inputGroup}>
                <FaFileInvoice style={styles.inputIcon} />
                <input
                  style={styles.input}
                  type="text"
                  name="gst_number"
                  placeholder="GST number"
                  value={formData.gst_number}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {/* Delivery partner fields */}
          {formData.role === 'delivery_partner' && (
            <>
              <div style={styles.sectionLabel}>Vehicle Details</div>
              <div style={styles.row}>
                <div style={styles.inputGroup}>
                  <FaMotorcycle style={styles.inputIcon} />
                  <select
                    style={styles.select}
                    name="vehicle_type"
                    value={formData.vehicle_type}
                    onChange={handleChange}
                  >
                    {VEHICLE_TYPES.map((v) => (
                      <option key={v.value} value={v.value}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={styles.inputGroup}>
                  <FaIdCard style={styles.inputIcon} />
                  <input
                    style={styles.input}
                    type="text"
                    name="vehicle_number"
                    placeholder="Vehicle number"
                    value={formData.vehicle_number}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            style={{
              ...styles.button,
              ...(submitting ? styles.buttonDisabled : {}),
            }}
            disabled={submitting}
          >
            <FaUserPlus />
            {submitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div style={styles.divider}>
          <span style={styles.dividerLine} />
          <span>or</span>
          <span style={styles.dividerLine} />
        </div>

        <div style={styles.footer}>
          Already have an account?{' '}
          <Link to="/login" style={styles.link}>
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
