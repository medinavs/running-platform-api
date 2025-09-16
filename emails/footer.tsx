// @ts-nocheck
import { Section, Img, Text, Link } from "@react-email/components";

export const EmailFooter = () => (
  <Section style={sectionStyle}>
    <table style={tableStyle}>
      <tbody>
        <tr>
          <td align="center">
            <Text style={titleStyle}>
              <span style={{color: '#000000', fontWeight: 'bold'}}>PAN</span>
              <span style={{color: '#FF5722', fontWeight: 'bold'}}>RUNNER</span>
            </Text>
            <Text style={sloganStyle}>
              Fazendo cada passo contar
            </Text>
          </td>
        </tr>
        <tr>
          <td align="center" style={{paddingTop: '16px', paddingBottom: '16px'}}>
            <table style={{margin: '0 auto'}}>
              <tbody>
                <tr>
                  <td style={{paddingRight: '12px'}}>
                    <Link href="#">
                      <Img
                        alt="Facebook"
                        height="36"
                        src="https://react.email/static/facebook-logo.png"
                        width="36"
                      />
                    </Link>
                  </td>
                  <td style={{paddingRight: '12px'}}>
                    <Link href="#">
                      <Img alt="X" height="36" src="https://react.email/static/x-logo.png" width="36" />
                    </Link>
                  </td>
                  <td>
                    <Link href="#">
                      <Img
                        alt="Instagram"
                        height="36"
                        src="https://react.email/static/instagram-logo.png"
                        width="36"
                      />
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td align="center">
            <Text style={addressStyle}>
              Rua Exemplo, 123 - Cidade, Estado
            </Text>
            <Text style={copyrightStyle}>
              © 2025 Panrunner Sports. Todos os direitos reservados.
            </Text>
          </td>
        </tr>
      </tbody>
    </table>
  </Section>
);

const sectionStyle = {
  textAlign: 'center',
  margin: '0 auto',
  width: '100%',
  padding: '20px 0'
};

const tableStyle = {
  width: '100%',
  maxWidth: '500px',
  margin: '0 auto',
  borderCollapse: 'collapse'
};

const titleStyle = {
  margin: '8px 0',
  fontSize: '18px',
  lineHeight: '24px',
  fontFamily: 'Arial, sans-serif',
  textAlign: 'center'
};

const sloganStyle = {
  marginTop: '4px',
  marginBottom: '0',
  fontSize: '16px',
  color: '#666666',
  lineHeight: '24px',
  fontFamily: 'Arial, sans-serif',
  textAlign: 'center'
};

const addressStyle = {
  margin: '8px 0',
  fontSize: '14px',
  color: '#666666',
  lineHeight: '20px',
  fontFamily: 'Arial, sans-serif',
  textAlign: 'center'
};

const copyrightStyle = {
  marginTop: '4px',
  marginBottom: '0',
  fontSize: '14px',
  color: '#666666',
  lineHeight: '20px',
  fontFamily: 'Arial, sans-serif',
  textAlign: 'center'
};