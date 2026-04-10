import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    produtos: '',
    assunto: '',
    comentarios: ''
  });
  const [status, setStatus] = useState({ submitted: false, loading: false, error: false, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitted: false, loading: true, error: false, message: '' });

    try {
      const response = await fetch('/contato.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ submitted: true, loading: false, error: false, message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' });
        setFormData({ nome: '', email: '', telefone: '', produtos: '', assunto: '', comentarios: '' });
      } else {
        setStatus({ submitted: false, loading: false, error: true, message: data.error || 'Erro ao enviar a mensagem.' });
      }
    } catch {
      setStatus({ submitted: false, loading: false, error: true, message: 'Erro de conexão. Tente novamente mais tarde.' });
    }
  };

  if (status.submitted) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#e6ffe6', border: '1px solid #b3ffb3', color: '#006600', borderRadius: '4px', marginBottom: '20px' }}>
        {status.message}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {status.error && (
        <div style={{ padding: '10px', backgroundColor: '#ffe6e6', border: '1px solid #ffb3b3', color: '#cc0000', borderRadius: '4px' }}>
          {status.message}
        </div>
      )}
      <div>
        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Nome *</label>
        <input type="text" name="nome" value={formData.nome} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
      </div>
      <div style={{ display: 'flex', gap: '15px' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>E-mail *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Telefone</label>
          <input type="tel" name="telefone" value={formData.telefone} onChange={handleChange} style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
        </div>
      </div>
      <div>
        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Código(s) do(s) produto(s) desejado(s)</label>
        <input type="text" name="produtos" value={formData.produtos} onChange={handleChange} style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
      </div>
      <div>
        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Assunto *</label>
        <input type="text" name="assunto" value={formData.assunto} onChange={handleChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} />
      </div>
      <div>
        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px' }}>Comentários *</label>
        <textarea name="comentarios" value={formData.comentarios} onChange={handleChange} required rows="5" style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}></textarea>
      </div>
      <p style={{ fontSize: '11px', color: '#666' }}>* Campos obrigatórios</p>
      <button type="submit" disabled={status.loading} style={{ padding: '12px 24px', backgroundColor: status.loading ? '#999' : '#cc0000', color: '#fff', border: 'none', borderRadius: '4px', cursor: status.loading ? 'not-allowed' : 'pointer', fontWeight: 'bold', alignSelf: 'flex-start' }}>
        {status.loading ? 'Enviando...' : 'Enviar Mensagem'}
      </button>
    </form>
  );
};

export default ContactForm;
