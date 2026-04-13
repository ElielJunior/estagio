import React, { useRef } from 'react'

type Props = any

export default function FichaSimples(props: Props) {
  const ref = useRef<HTMLDivElement | null>(null)

  const gerarPDF = async () => {
    const html2pdfModule = await import('html2pdf.js')
    const html2pdf = (html2pdfModule as any).default || html2pdfModule

    if (!ref.current) return

    html2pdf()
      .set({
        margin: 10,
        filename: 'ficha-cooperado.pdf',
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      })
      .from(ref.current)
      .save()
  }

  const sectionTitleStyle = {
    fontSize: '28px',
    fontWeight: 'bold' as const,
    marginTop: '28px',
    marginBottom: '14px',
    textAlign: 'left' as const
  }

  const textStyle = {
    margin: '6px 0',
    fontSize: '18px',
    textAlign: 'left' as const
  }

  return (
    <div style={{ padding: 20 }}>
      <button onClick={gerarPDF}>Baixar PDF</button>

      <div
        ref={ref}
        style={{
          width: '850px',
          background: '#fff',
          color: '#000',
          padding: '32px',
          marginTop: '20px',
          fontFamily: 'Arial, sans-serif',
          border: '1px solid #ccc',
          textAlign: 'left'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '30px',
            justifyContent: 'flex-start'
          }}
        >
          <img src="/coopaer.png" alt="Logo" style={{ width: '110px' }} />
          <h2
            style={{
              margin: 0,
              fontSize: '30px',
              textAlign: 'left',
              color: '#222'
            }}
          >
            FICHA DE MATRÍCULA – COOPERADO
          </h2>
        </div>

        <h3 style={sectionTitleStyle}>1. DADOS PESSOAIS</h3>
        <p style={textStyle}><b>Nome:</b> {props.nome}</p>
        <p style={textStyle}><b>Data de Nascimento:</b> {props.dataNascimento}</p>
        <p style={textStyle}><b>Sexo:</b> {props.sexo}</p>
        <p style={textStyle}><b>Estado Civil:</b> {props.estadoCivil}</p>

        <h3 style={sectionTitleStyle}>2. FILIAÇÃO</h3>
        <p style={textStyle}><b>Nome da Mãe:</b> {props.nomeMae}</p>
        <p style={textStyle}><b>Nome do Pai:</b> {props.nomePai}</p>

        <h3 style={sectionTitleStyle}>3. DOCUMENTOS</h3>
        <p style={textStyle}><b>CPF:</b> {props.cpf}</p>
        <p style={textStyle}><b>RG:</b> {props.rg}</p>
        <p style={textStyle}><b>Órgão Expedidor:</b> {props.orgaoExpedidor}</p>
        <p style={textStyle}><b>PIS/PASEP:</b> {props.pisPasep}</p>
        <p style={textStyle}><b>Registro no Conselho:</b> {props.registroConselho}</p>

        <h3 style={sectionTitleStyle}>4. ENDEREÇO</h3>
        <p style={textStyle}><b>Endereço:</b> {props.endereco}</p>
        <p style={textStyle}><b>Número:</b> {props.numero}</p>
        <p style={textStyle}><b>Complemento:</b> {props.complemento}</p>
        <p style={textStyle}><b>Bairro:</b> {props.bairro}</p>
        <p style={textStyle}><b>Cidade:</b> {props.cidade}</p>
        <p style={textStyle}><b>UF:</b> {props.uf}</p>
        <p style={textStyle}><b>CEP:</b> {props.cep}</p>

        <h3 style={sectionTitleStyle}>5. CONTATO</h3>
        <p style={textStyle}><b>E-mail:</b> {props.email}</p>
        <p style={textStyle}><b>Telefone:</b> {props.telefone}</p>

        <h3 style={sectionTitleStyle}>6. DADOS BANCÁRIOS</h3>
        <p style={textStyle}><b>Banco:</b> {props.banco}</p>
        <p style={textStyle}><b>Agência:</b> {props.agencia}</p>
        <p style={textStyle}><b>Conta:</b> {props.conta}</p>
        <p style={textStyle}><b>Tipo:</b> {props.tipoConta}</p>
        <p style={textStyle}><b>PIX:</b> {props.pixTipo}</p>
        <p style={textStyle}><b>Chave:</b> {props.pixChave}</p>

        <h3 style={sectionTitleStyle}>7. DEPENDENTES</h3>
        <p style={textStyle}><b>Nome:</b> {props.dependenteNome}</p>
        <p style={textStyle}><b>Data de Nascimento:</b> {props.dependenteDataNascimento}</p>
        <p style={textStyle}><b>Parentesco:</b> {props.dependenteParentesco}</p>

        <div
          style={{
            marginTop: '70px',
            display: 'flex',
            justifyContent: 'space-between',
            gap: '40px'
          }}
        >
          <div style={{ width: '45%', textAlign: 'center' }}>
            <div style={{ borderTop: '1px solid #000', paddingTop: '8px' }}>
              Assinatura do Cooperado
            </div>
          </div>

          <div style={{ width: '45%', textAlign: 'center' }}>
            <div style={{ borderTop: '1px solid #000', paddingTop: '8px' }}>
              Assinatura da Cooperativa
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}