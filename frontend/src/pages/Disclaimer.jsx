import React from 'react';
import { AlertCircle } from 'lucide-react';

const Disclaimer = () => {
  return (
    <div className="page-container">
      <section className="disclaimer-section">
        <div className="section-content">
          <div className="disclaimer-header">
            <AlertCircle className="disclaimer-icon" size={40} />
            <h1 className="page-title">Disclaimer</h1>
          </div>

          <div className="disclaimer-content">
            <div className="disclaimer-block">
              <h2 className="disclaimer-heading">Educational Purpose</h2>
              <p className="disclaimer-text">
                All materials provided on Zytrix are for educational purposes only. The content is designed to help learners understand concepts and build foundational knowledge.
              </p>
            </div>

            <div className="disclaimer-block">
              <h2 className="disclaimer-heading">No Professional Advice</h2>
              <p className="disclaimer-text">
                We do not provide financial, legal, or professional advice. The information in our resources should not be considered as professional consultation or expert guidance in any field.
              </p>
            </div>

            <div className="disclaimer-block">
              <h2 className="disclaimer-heading">No Guarantees</h2>
              <p className="disclaimer-text">
                No guarantees of results are implied or promised. Success in learning depends on individual effort, dedication, and application of the concepts learned. Zytrix is not responsible for any outcomes based on the use of our materials.
              </p>
            </div>

            <div className="disclaimer-block">
              <h2 className="disclaimer-heading">User Responsibility</h2>
              <p className="disclaimer-text">
                Users are responsible for their own decisions and actions. By using our resources, you acknowledge that you are solely responsible for how you apply the information provided.
              </p>
            </div>

            <div className="disclaimer-block">
              <h2 className="disclaimer-heading">Digital Product Policy</h2>
              <p className="disclaimer-text">
                All products are digital PDF files delivered via email. Due to the nature of digital products, no refunds will be provided after delivery. Please ensure you understand the product description before making a purchase.
              </p>
            </div>

            <div className="disclaimer-block">
              <h2 className="disclaimer-heading">Content Accuracy</h2>
              <p className="disclaimer-text">
                While we strive to ensure the accuracy and quality of our content, information may become outdated or require updates. We recommend cross-referencing information with multiple sources for critical applications.
              </p>
            </div>

            <div className="disclaimer-note">
              <p className="note-text">
                By purchasing and using any resource from Zytrix, you agree to these terms and acknowledge that you have read and understood this disclaimer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Disclaimer;
