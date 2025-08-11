import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Input, Typography, Button } from '@hkarapetyan/react-component';
import { useTranslation } from 'react-i18next';
import { useClientApi } from '../../api/clientApi';
import { SearchOutlined, CheckOutlined } from '@ant-design/icons';
import styles from '../../pages/profileSettings/ProfileSettings.module.css';
import { Images } from '../../assets/images';
import message from '../Message';
import { useAppDispatch } from '../../store/hooks';
import { loadUser } from '../../store/slices/authSlice';

const { Text } = Typography;

type CompanyOption = { id: string; name: string };

interface HideActivelyModalProps {
  open: boolean;
  onCancel: () => void;
  initialSelectedCompanies?: string[];
  onSuccess?: (selectedCompanyIds: string[]) => void;
}

const HideActivelyModal: React.FC<HideActivelyModalProps> = ({
  open,
  onCancel,
  initialSelectedCompanies = [],
  onSuccess,
}) => {
  const { t } = useTranslation();
  const { getCompanies, hideCompanies } = useClientApi();
  const dispatch = useAppDispatch();
  const [companies, setCompanies] = useState<CompanyOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchCompany, setSearchCompany] = useState('');
  const [tempSelectedCompanies, setTempSelectedCompanies] = useState<string[]>([]);

  useEffect(() => {
    if (open) {
      setTempSelectedCompanies(initialSelectedCompanies);
      (async () => {
        setLoading(true);
        try {
          const response = (await getCompanies()) as any;
          const companiesData: CompanyOption[] = (response?.companies || []).map((c: any) => ({
            id: String(c.id),
            name: c.title?.en || '',
          }));
          setCompanies(companiesData);
        } catch (e) {
          // noop
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [open, initialSelectedCompanies]);

  const filteredCompanies = useMemo(
    () =>
      companies.filter((c) =>
        c.name.toLowerCase().includes(searchCompany.toLowerCase()),
      ),
    [companies, searchCompany],
  );

  const toggleCompanySelection = (companyId: string) => {
    setTempSelectedCompanies((prev) => {
      if (prev.includes(companyId)) {
        return prev.filter((id) => id !== companyId);
      } else {
        if (prev.length >= 10) {
          message.warning(t('maxCompaniesSelected'));
          return prev;
        }
        return [...prev, companyId];
      }
    });
  };

  const handleHide = async () => {
    try {
      const ids = tempSelectedCompanies.map((id) => Number(id));
      await hideCompanies({ companies: ids });
      // refresh user data to update hidden companies and any dependent UI
      dispatch(loadUser());
      message.success(t('success'));
      onSuccess?.(tempSelectedCompanies);
      onCancel();
    } catch (e) {
      message.error(t('error'));
    }
  };

  return (
    <Modal
      title={t('hideActivelySearching')}
      open={open}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          {t('cancel')}
        </Button>,
        <Button key="hide" type="primary" onClick={handleHide} loading={loading}>
          {t('hide')}
        </Button>,
      ]}
    >
      <div className={styles.searchWrapper}>
        <div className="mb-16">
          <Text type="secondary">
            {t('selectedCompanies')}: {tempSelectedCompanies.length}/10
          </Text>
        </div>
        <Input
          prefix={<SearchOutlined />}
          placeholder={t('searchCompanies')}
          value={searchCompany}
          onChange={(e) => setSearchCompany(e.target.value)}
          className="mb-16"
        />
        <div
          className={
            filteredCompanies.length === 0
              ? `${styles.companiesList} ${styles.emptyCompaniesList}`
              : styles.companiesList
          }
        >
          {filteredCompanies.length === 0 ? (
            <div className={styles.emptySearchResult}>
              <img src={Images.warningOutlined} alt="warningOutlined" />
              <div>
                <Text type="secondary">{t('emptySearchResult')}</Text>
              </div>
            </div>
          ) : (
            filteredCompanies.map((company) => (
              <div
                key={company.id}
                className={styles.companyItem}
                onClick={() => toggleCompanySelection(company.id)}
              >
                <span>{company.name}</span>
                {tempSelectedCompanies.includes(company.id) && (
                  <CheckOutlined color="green" />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
};

export default HideActivelyModal;


