import Image from 'next/image';
import styles from './Clients.module.scss';

const clients = [
  { file: 'chatapp.svg', name: 'ChatApp', width: 265, height: 62 },
  { file: 'mts.svg', name: 'МТС', width: 76, height: 76 },
  { file: '1c.svg', name: '1C', width: 103, height: 50 },
  { file: 'sigma.svg', name: 'Sigma messaging', width: 219, height: 62 },
  { file: 'timeweb.svg', name: 'Timeweb', width: 267, height: 42 },
  { file: 'sape.svg', name: 'Sape', width: 282, height: 78 },
  { file: 'mailganer.svg', name: 'Mailganer', width: 251, height: 54 },
  { file: 'pyrus.svg', name: 'Pyrus', width: 264, height: 88 },
  { file: 'justai.svg', name: 'Just AI', width: 208, height: 59 },
  { file: 'bitrix24.svg', name: 'Битрикс24', width: 211, height: 38 },
  { file: 'mail.svg', name: 'Mail', width: 192, height: 63 },
  { file: 'mtslink.svg', name: 'МТС Линк', width: 213, height: 63 },
  { file: 'yandex.svg', name: 'Yandex', width: 231, height: 55 },
  { file: '1cbitrix.svg', name: '1С-Битрикс', width: 273, height: 54 },
  { file: 'vkontakte.svg', name: 'ВКонтакте', width: 221, height: 38 },
  { file: 'amocrm.svg', name: 'amoCRM', width: 279, height: 54 },
];

export default function Clients() {
  return (
    <section className={styles.clients} aria-labelledby="clients-title">
      <div className={styles.inner}>
        <h2 className={styles.title} id="clients-title">
          Мы работаем <span>для них</span>
        </h2>
        <ul className={styles.grid}>
          {clients.map((client) => (
            <li className={styles.logoCell} key={client.file}>
              <Image
                src={`/images/clients/${client.file}`}
                alt={client.name}
                width={client.width}
                height={client.height}
                sizes="(max-width: 620px) 40vw, (max-width: 900px) 26vw, 18vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}