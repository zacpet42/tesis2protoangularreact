import React from 'react'
import './HospitalDashboard.css'

const moduleTabs = [
    { id: 'patients', number: '2', label: 'Pacientes' },
    { id: 'records', number: '3', label: 'Atención' },
    { id: 'appointments', number: '4', label: 'Citas' },
    { id: 'assistant', number: '5', label: 'Asistente IA' },
    { id: 'productivity', number: '6', label: 'Productividad' },
]

const patients = [
    { id: 'P-001', name: 'María Torres', age: 58, area: 'Rehabilitación', status: 'En terapia', risk: 'Medio' },
    { id: 'P-002', name: 'Carlos Medina', age: 41, area: 'Medicina física', status: 'Cita pendiente', risk: 'Bajo' },
    { id: 'P-003', name: 'Rosa Salazar', age: 67, area: 'Rehabilitación', status: 'Seguimiento', risk: 'Alto' },
]

const productivityStats = [
    { label: 'Tiempo por tarea', before: '8.41 min', after: '6.15 min', progress: 73, change: '-26.9%' },
    { label: 'Satisfacción SUS', before: '53.7 pts', after: '73.7 pts', progress: 82, change: '+20 pts' },
    { label: 'Tareas sin retrabajo', before: '70.6%', after: '85.4%', progress: 85, change: '+14.8 pp' },
    { label: 'Precisión de registro', before: '71.5%', after: '87.4%', progress: 87, change: '+15.9 pp' },
]

function HospitalDashboard({ onLogout }) {
    const angularFrameRef = React.useRef(null)
    const [activeModule, setActiveModule] = React.useState('patients')
    const [selectedPatient, setSelectedPatient] = React.useState(patients[0])
    const [search, setSearch] = React.useState('')
    const [note, setNote] = React.useState('')
    const [assistantText, setAssistantText] = React.useState('')
    const [assistantMessages, setAssistantMessages] = React.useState([
        {
            type: 'ia',
            text: 'Validé el contexto del servicio. Hay una cita por validar y un registro con riesgo alto.',
        },
    ])
    const [angularState, setAngularState] = React.useState({
        connected: false,
        count: 0,
        confirmed: false,
    })

    React.useEffect(() => {
        const receiveAngularMessage = (event) => {
            if (
                event.source !== angularFrameRef.current?.contentWindow ||
                event.data?.type !== 'angular-appointments'
            ) {
                return
            }

            setAngularState({
                connected: true,
                count: Number(event.data.count) || 0,
                confirmed: Boolean(event.data.confirmed),
            })
        }

        window.addEventListener('message', receiveAngularMessage)
        return () => window.removeEventListener('message', receiveAngularMessage)
    }, [])

    const filteredPatients = patients.filter((patient) =>
        patient.name.toLowerCase().includes(search.toLowerCase()) ||
        patient.id.toLowerCase().includes(search.toLowerCase())
    )

    const sendAssistantMessage = () => {
        if (!assistantText.trim()) {
            return
        }

        const reply = buildAssistantReply(assistantText, selectedPatient)
        setAssistantMessages((messages) => [
            ...messages,
            { type: 'user', text: assistantText },
            { type: 'ia', text: reply },
        ])
        setAssistantText('')
    }

    const renderModule = () => {
        if (activeModule === 'patients') {
            return (
                <section className="module-panel">
                    <div className="section-heading">
                        <p>Módulo 2</p>
                        <h2>Gestión de pacientes</h2>
                    </div>
                    <div className="patient-layout">
                        <div className="patient-list">
                            <input
                                className="search-field"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Buscar por nombre o código"
                            />
                            {filteredPatients.map((patient) => (
                                <button
                                    className={`patient-row ${selectedPatient.id === patient.id ? 'active' : ''}`}
                                    key={patient.id}
                                    onClick={() => setSelectedPatient(patient)}
                                >
                                    <span>{patient.id}</span>
                                    <strong>{patient.name}</strong>
                                    <small>{patient.area}</small>
                                </button>
                            ))}
                        </div>

                        <div className="patient-detail">
                            <div>
                                <span className={`risk-pill risk-${selectedPatient.risk.toLowerCase()}`}>{selectedPatient.risk}</span>
                                <h3>{selectedPatient.name}</h3>
                                <p>{selectedPatient.area}</p>
                            </div>
                            <div className="detail-grid">
                                <div>
                                    <span>Edad</span>
                                    <strong>{selectedPatient.age}</strong>
                                </div>
                                <div>
                                    <span>Estado</span>
                                    <strong>{selectedPatient.status}</strong>
                                </div>
                                <div>
                                    <span>Última atención</span>
                                    <strong>26/06/2026</strong>
                                </div>
                                <div>
                                    <span>Próxima cita</span>
                                    <strong>48 horas</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )
        }

        if (activeModule === 'records') {
            return (
                <section className="module-panel">
                    <div className="section-heading">
                        <p>Módulo 3</p>
                        <h2>Registro de atención</h2>
                    </div>
                    <div className="record-layout">
                        <form className="clinical-form">
                            <label>
                                Paciente
                                <input value={selectedPatient.name} readOnly />
                            </label>
                            <label>
                                Tipo de atención
                                <select defaultValue="terapia">
                                    <option value="terapia">Terapia física</option>
                                    <option value="consulta">Consulta médica</option>
                                    <option value="control">Control administrativo</option>
                                </select>
                            </label>
                            <label>
                                Observación
                                <textarea
                                    value={note}
                                    onChange={(event) => setNote(event.target.value)}
                                    placeholder="Registrar evolución, indicaciones o incidencia"
                                />
                            </label>
                            <button type="button" onClick={() => setNote('Paciente presenta evolución favorable. Se recomienda continuar terapia y validar próxima cita.')}>
                                Generar borrador IA
                            </button>
                        </form>

                        <div className="validation-box">
                            <h3>Validación inteligente</h3>
                            <ul>
                                <li>Documento de identidad verificado.</li>
                                <li>Campos clínicos principales completos.</li>
                                <li>{note.length > 20 ? 'Observación lista para guardar.' : 'Falta completar la observación.'}</li>
                            </ul>
                        </div>
                    </div>
                </section>
            )
        }

        if (activeModule === 'appointments') {
            return (
                <section className="module-panel angular-module">
                    <div className="angular-frame-header">
                        <div className="section-heading">
                            <p>Módulo 4 · Angular</p>
                            <h2>Citas y rehabilitación</h2>
                        </div>
                        <div className={`integration-status ${angularState.connected ? 'connected' : ''}`}>
                            <span>{angularState.connected ? 'Angular conectado' : 'Conectando Angular'}</span>
                            <strong>
                                {angularState.count} {angularState.count === 1 ? 'cita' : 'citas'}
                                {angularState.confirmed ? ' confirmadas' : ''}
                            </strong>
                        </div>
                    </div>
                    <div className="angular-frame-shell">
                        <iframe
                            ref={angularFrameRef}
                            className="angular-frame"
                            src="http://localhost:4200"
                            title="Agenda de citas implementada con Angular"
                        />
                    </div>
                </section>
            )
        }

        if (activeModule === 'assistant') {
            return (
                <section className="module-panel">
                    <div className="section-heading">
                        <p>Módulo 5</p>
                        <h2>Asistente IA</h2>
                    </div>
                    <div className="assistant-panel">
                        <div className="assistant-messages">
                            {assistantMessages.map((message, index) => (
                                <div className={`message ${message.type}`} key={`${message.type}-${index}`}>
                                    {message.text}
                                </div>
                            ))}
                        </div>
                        <div className="assistant-actions">
                            <button onClick={() => setAssistantText('Resume el estado del paciente seleccionado')}>Resumen</button>
                            <button onClick={() => setAssistantText('Detecta errores en el registro')}>Errores</button>
                            <button onClick={() => setAssistantText('Sugiere una cita disponible')}>Cita</button>
                        </div>
                        <div className="assistant-input">
                            <input
                                value={assistantText}
                                onChange={(event) => setAssistantText(event.target.value)}
                                onKeyDown={(event) => event.key === 'Enter' ? sendAssistantMessage() : null}
                                placeholder="Escribe una consulta para el asistente"
                            />
                            <button onClick={sendAssistantMessage}>Enviar</button>
                        </div>
                    </div>
                </section>
            )
        }

        return (
            <section className="module-panel">
                <div className="section-heading">
                    <p>Módulo 6</p>
                    <h2>Dashboard de productividad</h2>
                </div>
                <div className="stats-grid">
                    {productivityStats.map((stat) => (
                        <article className="stat-card" key={stat.label}>
                            <div className="stat-header">
                                <h3>{stat.label}</h3>
                                <strong>{stat.change}</strong>
                            </div>
                            <div className="comparison">
                                <span>Antes: {stat.before}</span>
                                <span>Después: {stat.after}</span>
                            </div>
                            <div className="bar">
                                <span style={{ width: `${stat.progress}%` }}></span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        )
    }

    return (
        <main className="dashboard-shell">
            <aside className="sidebar">
                <div className="brand-block">
                    <span>ES</span>
                    <div>
                        <h1>Hospital Essalud</h1>
                        <p>Servicio Callao 2026</p>
                    </div>
                </div>

                <nav className="module-nav" aria-label="Módulos">
                    {moduleTabs.map((tab) => (
                        <button
                            className={activeModule === tab.id ? 'active' : ''}
                            key={tab.id}
                            onClick={() => setActiveModule(tab.id)}
                        >
                            <span>{tab.number}</span>
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </aside>

            <div className="content-area">
                <header className="topbar">
                    <div>
                        <span className="eyebrow">Prototipo React + Angular</span>
                        <h2>Sistema interno con asistencia inteligente</h2>
                    </div>
                    <button className="logout-button" onClick={onLogout}>Salir</button>
                </header>

                <div className="summary-row">
                    <article>
                        <span>Usuarios</span>
                        <strong>52</strong>
                    </article>
                    <article>
                        <span>Grupo experimental</span>
                        <strong>26</strong>
                    </article>
                    <article>
                        <span>Reducción de tiempo</span>
                        <strong>26.9%</strong>
                    </article>
                </div>

                {renderModule()}
            </div>
        </main>
    )
}

function buildAssistantReply(text, patient) {
    const value = text.toLowerCase()

    if (value.includes('error')) {
        return 'Revisé el registro: faltan observación clínica detallada y confirmación de próxima cita.'
    }

    if (value.includes('cita')) {
        return `Para ${patient.name}, recomiendo validar una cita dentro de 48 horas en el bloque con menor espera.`
    }

    if (value.includes('resume') || value.includes('resumen')) {
        return `${patient.name} está en ${patient.area}, con estado "${patient.status}" y nivel de riesgo ${patient.risk}.`
    }

    return 'Puedo apoyar con resumen del paciente, validación de errores, sugerencia de cita y borrador de observación.'
}

export default HospitalDashboard
