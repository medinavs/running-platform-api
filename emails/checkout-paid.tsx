// @ts-nocheck
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Hr,
  Link,
  Heading,
  Preview,
  Img,
  Row,
  Column
} from "@react-email/components";
import { EmailFooter } from "./footer";

export const CheckoutPaidEmail = ({
  userName,
  eventName,
  eventDate,
  eventAddress,
  eventCity,
  eventState,
  orderInfo,
  qrCodeUrl
}) => (
  <Html>
    <Head />
    <Preview>Sua inscrição para {eventName} foi confirmada!</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={headerSection}>
          <Heading as="h2" style={h2Style}>
            Inscrição Confirmada!
          </Heading>
        </Section>
        
        <Text style={paragraph}>
          Olá {orderInfo.participant_name || userName},
        </Text>
        
        <Text style={paragraph}>
          Seu pagamento foi processado com sucesso e sua inscrição para o evento <strong>{eventName}</strong> está confirmada!
        </Text>
        
        <Section style={ticketSection}>
          <Heading as="h3" style={ticketHeader}>
            COMPROVANTE DE INSCRIÇÃO
          </Heading>
          
          {qrCodeUrl && (
            <div style={qrCodeContainer}>
              <Img
                src={qrCodeUrl}
                alt="QR Code de confirmação"
                width="150"
                height="150"
              />
            </div>
          )}
          
          <Row style={ticketDetailsContainer}>
            <Column>
              <Text style={ticketDetailLabel}>Participante:</Text>
              <Text style={ticketDetailValue}>{orderInfo.participant_name}</Text>
              
              <Text style={ticketDetailLabel}>CPF:</Text>
              <Text style={ticketDetailValue}>{orderInfo.participant_cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')}</Text>
              
              <Text style={ticketDetailLabel}>Evento:</Text>
              <Text style={ticketDetailValue}>{eventName}</Text>
              
              <Text style={ticketDetailLabel}>Data:</Text>
              <Text style={ticketDetailValue}>{eventDate}</Text>
            </Column>
            
            <Column>
              <Text style={ticketDetailLabel}>Categoria:</Text>
              <Text style={ticketDetailValue}>{orderInfo.category}</Text>
              
              <Text style={ticketDetailLabel}>Número do peito:</Text>
              <Text style={ticketDetailValue}>{orderInfo.bib_number || "A ser definido"}</Text>
              
              {orderInfo.t_shirt_size && (
                <>
                  <Text style={ticketDetailLabel}>Tamanho da camiseta:</Text>
                  <Text style={ticketDetailValue}>{orderInfo.t_shirt_size}</Text>
                </>
              )}
              
              {orderInfo.age_group && (
                <>
                  <Text style={ticketDetailLabel}>Faixa etária:</Text>
                  <Text style={ticketDetailValue}>{orderInfo.age_group}</Text>
                </>
              )}
            </Column>
          </Row>
          
          <Text style={ticketDetailLabel}>Local:</Text>
          <Text style={{...ticketDetailValue, textAlign: 'center'}}>
            {`${eventAddress}, ${eventCity}-${eventState}`}
          </Text>
          
          <Hr style={ticketDivider} />
          
          <Section style={paymentSection}>
            <Text style={paymentDetailHeader}>DETALHES DO PAGAMENTO</Text>
            <Row>
              <Column>
                <Text style={paymentDetailLabel}>Valor:</Text>
                <Text style={paymentDetailLabel}>Método:</Text>
                <Text style={paymentDetailLabel}>Status:</Text>
                <Text style={paymentDetailLabel}>Data:</Text>
                <Text style={paymentDetailLabel}>ID da transação:</Text>
              </Column>
              <Column>
                <Text style={paymentDetailValue}>R$ {(orderInfo.amount/100).toFixed(2).replace('.', ',')}</Text>
                <Text style={paymentDetailValue}>
                  {orderInfo.payment_method === 'boleto' ? 'Boleto' : 'Cartão de crédito'}
                </Text>
                <Text style={paymentDetailValue}>
                  {orderInfo.payment_status === 'paid' ? 'Pago' : 'Pendente'}
                </Text>
                <Text style={paymentDetailValue}>
                  {new Date(orderInfo.created_at).toLocaleDateString('pt-BR')}
                </Text>
                <Text style={paymentDetailValue}>
                  {orderInfo.checkout_session_id.substring(0, 12)}
                </Text>
              </Column>
            </Row>
            
            {orderInfo.payment_method === 'boleto' && orderInfo.boleto_url && (
              <Section style={{marginTop: '10px', textAlign: 'center'}}>
                <Link href={orderInfo.boleto_url} style={{
                  ...buttonStyle,
                  backgroundColor: '#4CAF50'
                }}>
                  ACESSAR BOLETO
                </Link>
              </Section>
            )}
          </Section>
        </Section>
        
        <Section style={{margin: '30px 0 20px'}}>
          <Text style={importantNote}>
            IMPORTANTE: Apresente este comprovante no dia do evento para retirar seu kit.
          </Text>
        </Section>
        
        <Text style={paragraph}>
          Preparamos algumas informações importantes para você se organizar:
        </Text>
        
        <ul style={listStyle}>
          <li style={listItemStyle}>Chegue com antecedência para retirar seu kit de participação</li>
          <li style={listItemStyle}>Lembre-se de levar um documento com foto para identificação</li>
          <li style={listItemStyle}>Recomendamos que você se hidrate bem antes da prova</li>
          <li style={listItemStyle}>Confira o percurso e regras específicas da sua categoria</li>
        </ul>
        
        <Section style={{textAlign: 'center', margin: '30px 0'}}>
          <Link
            href={`https://panrunnersports.com.br/events/${orderInfo.event_id}`}
            style={buttonStyle}
          >
            VER DETALHES DO EVENTO
          </Link>
        </Section>
        
        <Text style={paragraph}>
          Se precisar de assistência ou tiver dúvidas sobre o evento, entre em contato com nossa equipe de suporte em <Link href="mailto:suporte@panrunnersports.com.br" style={link}>suporte@panrunnersports.com.br</Link>.
        </Text>
        
        <Text style={paragraph}>
          Estamos ansiosos para recebê-lo no evento!
        </Text>
        
        <Text style={paragraph}>
          Atenciosamente,<br />
          Equipe PanRunner
        </Text>
        
        <Hr style={hr} />
        
        <EmailFooter />
      </Container>
    </Body>
  </Html>
);

const main = {
  fontFamily: 'Arial, sans-serif',
  backgroundColor: '#ffffff',
};

const container = {
  maxWidth: '600px',
  margin: '0 auto',
  padding: '20px',
};

const headerSection = {
  textAlign: 'center',
  margin: '0 0 30px',
};

const h2Style = {
  color: '#333',
  fontSize: '28px',
  margin: '0',
  padding: '0',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#3a3a3a',
  margin: '16px 0',
};

const ticketSection = {
  margin: '25px 0',
  border: '2px solid #FF5722',
  borderRadius: '8px',
  padding: '5px',
};

const ticketHeader = {
  textAlign: 'center',
  backgroundColor: '#FF5722',
  color: 'white',
  padding: '10px',
  margin: '0',
  fontSize: '18px',
  fontWeight: 'bold',
};

const qrCodeContainer = {
  textAlign: 'center',
  margin: '20px 0',
};

const ticketDetailsContainer = {
  padding: '10px 20px',
};

const ticketDetailLabel = {
  fontSize: '14px',
  color: '#777',
  margin: '8px 0 2px',
};

const ticketDetailValue = {
  fontSize: '16px',
  fontWeight: 'bold',
  color: '#333',
  margin: '0 0 10px',
};

const ticketDivider = {
  borderColor: '#eaeaea',
  margin: '15px 0',
  borderStyle: 'dashed',
};

const paymentSection = {
  backgroundColor: '#f9f9f9',
  padding: '15px',
  borderRadius: '4px',
  margin: '0 0 5px',
};

const paymentDetailHeader = {
  fontSize: '16px',
  fontWeight: 'bold',
  margin: '0 0 15px',
  textAlign: 'center',
};

const paymentDetailLabel = {
  fontSize: '14px',
  color: '#777',
  margin: '5px 0',
};

const paymentDetailValue = {
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#333',
  margin: '5px 0',
};

const importantNote = {
  textAlign: 'center',
  fontSize: '16px',
  fontWeight: 'bold',
  color: '#FF5722',
  padding: '10px',
  border: '1px dashed #FF5722',
  borderRadius: '5px',
};

const listStyle = {
  paddingLeft: '20px',
  margin: '16px 0',
};

const listItemStyle = {
  margin: '8px 0',
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#3a3a3a',
};

const buttonStyle = {
  display: 'inline-block',
  backgroundColor: '#FF5722',
  color: '#ffffff',
  fontWeight: 'bold',
  padding: '12px 24px',
  borderRadius: '4px',
  textDecoration: 'none',
  textAlign: 'center',
};

const link = {
  color: '#FF5722',
  textDecoration: 'underline',
};

const hr = {
  borderColor: '#eaeaea',
  margin: '26px 0',
};

export default CheckoutPaidEmail;