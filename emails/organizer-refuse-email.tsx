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
  Preview
} from "@react-email/components";
import { EmailFooter } from "./footer";

export const OrganizerRefuseEmail = ({
  userName,
  refuseReason
}) => (
  <Html>
    <Head />
    <Preview>Atualização sobre seu pedido para ser organizador na PanRunner</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading as="h2" style={h2Style}>
          Atualização sobre seu pedido para ser organizador
        </Heading>
        
        <Text style={paragraph}>
          Olá {userName},
        </Text>
        
        <Text style={paragraph}>
          Agradecemos seu interesse em se tornar um organizador de eventos na plataforma PanRunner.
        </Text>
        
        <Text style={paragraph}>
          Após uma análise cuidadosa do seu pedido, infelizmente não podemos aprovar sua solicitação neste momento.
        </Text>
        
        {refuseReason && (
          <Section style={reasonBox}>
            <Heading as="h3" style={h3Style}>
              Motivo:
            </Heading>
            
            <Text style={reasonText}>
              {refuseReason}
            </Text>
          </Section>
        )}
        
        <Text style={paragraph}>
          Você pode fazer uma nova solicitação após 30 dias, considerando os pontos mencionados acima.
        </Text>
        
        <Text style={{...paragraph, fontWeight: 'bold'}}>
          Ainda queremos você conosco! Você ainda pode participar de eventos e aproveitar todos os outros recursos da plataforma como usuário.
        </Text>
        
        <Text style={paragraph}>
          Se tiver dúvidas ou precisar de esclarecimentos adicionais, não hesite em entrar em contato com nossa equipe de suporte em <Link href="mailto:suporte@panrunnersports.com.br" style={link}>suporte@panrunnersports.com.br</Link>.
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

const h2Style = {
  color: '#333',
  fontSize: '24px',
  marginBottom: '20px',
};

const h3Style = {
  marginTop: 0,
  fontSize: '18px',
  color: '#444',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#3a3a3a',
  margin: '16px 0',
};

const reasonBox = {
  margin: '20px 0',
  padding: '15px',
  border: '1px solid #eaeaea',
  borderRadius: '5px',
  backgroundColor: '#f9f9f9',
};

const reasonText = {
  fontSize: '16px',
  lineHeight: '1.5',
  margin: '8px 0',
  fontStyle: 'italic',
};

const link = {
  color: '#FF5722',
  textDecoration: 'underline',
};

const hr = {
  borderColor: '#eaeaea',
  margin: '26px 0',
};

export default OrganizerRefuseEmail;