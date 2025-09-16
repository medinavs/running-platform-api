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
  Row,
  Column
} from "@react-email/components";
import { EmailFooter } from "./footer";

export const BoletoToPayEmail = ({
  userName,
  eventName,
  eventDate,
  eventAddress,
  eventCity,
  eventState,
  orderInfo,
  boletoUrl,
  boletoExpirationDate
}) => (
  <Html>
    <Head />
    <Preview>Seu boleto para o evento {eventName} foi gerado</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={headerSection}>
          <Heading as="h2" style={h2Style}>
            Boleto Gerado com Sucesso
          </Heading>
        </Section>
        
        <Text style={paragraph}>
          Olá {orderInfo.participant_name || userName},
        </Text>
        
        <Text style={paragraph}>
          Sua pré-inscrição para o evento <strong>{eventName}</strong> foi realizada e um boleto foi gerado para o pagamento.
        </Text>
        
        <Section style={alertSection}>
          <Text style={alertText}>
            <strong>ATENÇÃO:</strong> Sua vaga só será garantida após o pagamento do boleto.
          </Text>
        </Section>
        
        <Section style={boletoSection}>
          <Heading as="h3" style={boletoHeader}>
            BOLETO PARA PAGAMENTO
          </Heading>
          
          <Row style={boletoDetailsContainer}>
            <Column>
              <Text style={boletoDetailLabel}>Evento:</Text>
              <Text style={boletoDetailValue}>{eventName}</Text>
              
              <Text style={boletoDetailLabel}>Participante:</Text>
              <Text style={boletoDetailValue}>{orderInfo.participant_name}</Text>
              
              <Text style={boletoDetailLabel}>Categoria:</Text>
              <Text style={boletoDetailValue}>{orderInfo.category}</Text>
            </Column>
            
            <Column>
              <Text style={boletoDetailLabel}>Valor:</Text>
              <Text style={boletoDetailValue}>R$ {(orderInfo.amount).toFixed(2).replace('.', ',')}</Text>
              
              <Text style={boletoDetailLabel}>Vencimento:</Text>
              <Text style={boletoDetailValue}>{boletoExpirationDate || "Em até 3 dias úteis"}</Text>
              
              <Text style={boletoDetailLabel}>Status:</Text>
              <Text style={{...boletoDetailValue, color: '#FF5722'}}>Aguardando pagamento</Text>
            </Column>
          </Row>
          
          <Section style={{textAlign: 'center', margin: '25px 0 15px'}}>
            <Link
              href={boletoUrl}
              style={boletoButtonStyle}
              target="_blank"
              rel="noopener noreferrer"
            >
              ACESSAR BOLETO
            </Link>
          </Section>
          
          <Text style={boletoNote}>
            O link para o boleto também estará disponível na sua área do participante no site.
          </Text>
        </Section>
        
        <Section style={instructionsSection}>
          <Heading as="h3" style={instructionsHeader}>
            Instruções para Pagamento
          </Heading>
          
          <ul style={listStyle}>
            <li style={listItemStyle}>Você pode pagar o boleto em qualquer banco, casas lotéricas ou pelo seu aplicativo bancário;</li>
            <li style={listItemStyle}>Após o pagamento, o prazo para compensação é de até 3 dias úteis;</li>
            <li style={listItemStyle}>Seu número de peito será gerado automaticamente após a confirmação do pagamento;</li>
            <li style={listItemStyle}>Caso o pagamento não seja realizado até a data de vencimento, sua inscrição será cancelada.</li>
          </ul>
        </Section>
        
        <Section style={{margin: '30px 0 20px'}}>
          <Text style={eventInfoHeader}>
            Detalhes do evento:
          </Text>
          
          <Row style={eventDetailsContainer}>
            <Column>
              <Text style={eventDetailLabel}>Data:</Text>
              <Text style={eventDetailValue}>{eventDate}</Text>
            </Column>
            
            <Column>
              <Text style={eventDetailLabel}>Local:</Text>
              <Text style={eventDetailValue}>{`${eventAddress}, ${eventCity}-${eventState}`}</Text>
            </Column>
          </Row>
        </Section>
        
        <Section style={{textAlign: 'center', margin: '30px 0'}}>
          <Link
            href={`https://panrunnersports.com.br/events/${orderInfo.event_id}`}
            style={buttonStyle}
          >
            VER DETALHES DO EVENTO
          </Link>
        </Section>
        
        <Text style={paragraph}>
          Se precisar de assistência ou tiver dúvidas sobre o pagamento, entre em contato com nossa equipe de suporte em <Link href="mailto:suporte@panrunnersports.com.br" style={link}>suporte@panrunnersports.com.br</Link>.
        </Text>
        
        <Text style={paragraph}>
          Agradecemos sua inscrição!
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

const alertSection = {
  margin: '20px 0',
  padding: '12px',
  backgroundColor: '#FFF3CD',
  borderRadius: '6px',
  borderLeft: '4px solid #FFC107',
};

const alertText = {
  fontSize: '16px',
  color: '#856404',
  margin: '0',
  textAlign: 'center',
};

const boletoSection = {
  margin: '25px 0',
  border: '2px solid #4CAF50',
  borderRadius: '8px',
  padding: '5px',
};

const boletoHeader = {
  textAlign: 'center',
  backgroundColor: '#4CAF50',
  color: 'white',
  padding: '10px',
  margin: '0',
  fontSize: '18px',
  fontWeight: 'bold',
};

const boletoDetailsContainer = {
  padding: '15px 20px',
};

const boletoDetailLabel = {
  fontSize: '14px',
  color: '#777',
  margin: '8px 0 2px',
};

const boletoDetailValue = {
  fontSize: '16px',
  fontWeight: 'bold',
  color: '#333',
  margin: '0 0 10px',
};

const boletoButtonStyle = {
  display: 'inline-block',
  backgroundColor: '#4CAF50',
  color: '#ffffff',
  fontWeight: 'bold',
  padding: '14px 30px',
  borderRadius: '4px',
  textDecoration: 'none',
  textAlign: 'center',
  fontSize: '16px',
};

const boletoNote = {
  fontSize: '14px',
  fontStyle: 'italic',
  color: '#666',
  margin: '10px 0',
  textAlign: 'center',
};

const instructionsSection = {
  margin: '30px 0',
  padding: '15px',
  backgroundColor: '#f9f9f9',
  borderRadius: '8px',
  border: '1px solid #eaeaea',
};

const instructionsHeader = {
  fontSize: '18px',
  color: '#333',
  margin: '0 0 15px',
};

const listStyle = {
  paddingLeft: '20px',
  margin: '10px 0',
};

const listItemStyle = {
  margin: '8px 0',
  fontSize: '15px',
  lineHeight: '1.5',
  color: '#3a3a3a',
};

const eventInfoHeader = {
  fontSize: '17px',
  fontWeight: 'bold',
  color: '#333',
  margin: '0 0 15px',
};

const eventDetailsContainer = {
  padding: '0 10px',
};

const eventDetailLabel = {
  fontSize: '14px',
  color: '#777',
  margin: '5px 0 2px',
};

const eventDetailValue = {
  fontSize: '15px',
  fontWeight: 'bold',
  color: '#333',
  margin: '0 0 8px',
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

export default BoletoToPayEmail;